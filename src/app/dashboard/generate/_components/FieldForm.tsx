'use client';

import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm } from 'react-hook-form';

import {
  type AddFieldBound,
  prioritiesHighToLow,
  titleOrders,
  type FieldMap,
  emptyOption,
  type ValidOption,
  fieldTypes,
  type EditFieldBound,
  type UiField,
} from './GeneratorComponents';

// shadcn
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldGroup, FieldSeparator } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { convertNaNToEmptyString } from './Number';
import { Plus, Trash2 } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const requiredStringSchema = z.string().trim().min(1).max(255);
/** could be an empty string */
const optionalStringSchema = z.string().trim().max(255);
const optionalNumberSchema = z.union([z.number(), z.literal('')]);
export const optionalNumberFromStringInputSchema = z
  .string() // tell RHF the input is string
  .or(z.number()) // also allow numbers
  .transform((val) => {
    // convert to number since input stores it as string
    if (typeof val === 'string' && val.trim() === '') return '';
    return convertNaNToEmptyString(Number(val));
  })
  .pipe(optionalNumberSchema);
const titleBaseSchema = z.object({
  titlePriority: z.union([z.enum(prioritiesHighToLow), z.literal('')]),
  titleOrder: z.union([z.enum(titleOrders), z.literal('')]),
});

const checkboxFormSchema = titleBaseSchema.extend({
  fieldName: requiredStringSchema,
  description: requiredStringSchema,
  titleText: optionalStringSchema,
  defaultValue: z.boolean(),
});
const numberFormSchema = titleBaseSchema.extend({
  fieldName: requiredStringSchema,
  defaultValue: optionalNumberFromStringInputSchema,
  addToTitle: z.boolean(),
});
const textFormSchema = titleBaseSchema.extend({
  fieldName: requiredStringSchema,
  defaultValue: optionalStringSchema,
  addToTitle: z.boolean(),
});
const optionSchema = titleBaseSchema.extend({
  optionName: requiredStringSchema,
  description: requiredStringSchema,
  titleText: optionalStringSchema,
});
const selectFormSchema = z.object({
  fieldName: requiredStringSchema,
  defaultValue: optionalNumberFromStringInputSchema,
  options: z.tuple([optionSchema], optionSchema),
});

type CheckboxFormSchema = z.infer<typeof checkboxFormSchema>;
type TextFormSchema = z.infer<typeof textFormSchema>;
type NumberFormSchema = z.infer<typeof numberFormSchema>;
type SelectFormSchema = z.infer<typeof selectFormSchema>;
type OptionSchema = z.infer<typeof optionSchema>;

export interface SchemaMap {
  checkbox: CheckboxFormSchema;
  number: NumberFormSchema;
  text: TextFormSchema;
  select: SelectFormSchema;
  option: OptionSchema;
}

const formDefaults: SchemaMap = {
  // use getters to avoid sharing a polluted reference
  get checkbox() {
    return {
      description: '',
      fieldName: '',
      defaultValue: false,
      titleText: '',
      titlePriority: '',
      titleOrder: '',
    } satisfies CheckboxFormSchema;
  },
  get number() {
    return {
      fieldName: '',
      defaultValue: '',
      addToTitle: false,
      titlePriority: '',
      titleOrder: '',
    } satisfies NumberFormSchema;
  },
  get text() {
    return {
      fieldName: '',
      defaultValue: '',
      addToTitle: false,
      titlePriority: '',
      titleOrder: '',
    } satisfies TextFormSchema;
  },
  get select() {
    return {
      fieldName: '',
      defaultValue: '',
      options: [formDefaults.option],
    } satisfies SelectFormSchema;
  },
  get option() {
    return {
      optionName: '',
      description: '',
      titleText: '',
      titleOrder: '',
      titlePriority: '',
    } satisfies OptionSchema;
  },
};

// prefer overload over generic since TS fails to narrow otherwise
function parseFieldIntoFormDefault(
  field: FieldMap['checkbox'],
): SchemaMap['checkbox'];
function parseFieldIntoFormDefault(
  field: FieldMap['number'],
): SchemaMap['number'];
function parseFieldIntoFormDefault(field: FieldMap['text']): SchemaMap['text'];
function parseFieldIntoFormDefault(
  field: FieldMap['select'],
): SchemaMap['select'];
function parseFieldIntoFormDefault(field: UiField) {
  switch (field.type) {
    case 'checkbox': {
      const checkboxDefault: SchemaMap['checkbox'] = {
        description: field.description,
        fieldName: field.fieldName,
        titleText: field.title?.text ?? '',
        titleOrder: field.title?.order ?? '',
        titlePriority: field.title?.priority ?? '',
        defaultValue: field.defaultValue ?? false,
      };
      return checkboxDefault;
    }
    case 'number':
    case 'text': {
      const freeformDefault: SchemaMap[typeof field.type] = {
        fieldName: field.fieldName,
        addToTitle: field.title?.addToTitle ?? false,
        titleOrder: field.title?.order ?? '',
        titlePriority: field.title?.priority ?? '',
        ...(field.type === 'text'
          ? { defaultValue: field.defaultValue || '' }
          : { defaultValue: field.defaultValue || '' }),
      };
      return freeformDefault;
    }
    case 'select': {
      const selectDefault: SchemaMap['select'] = {
        fieldName: field.fieldName,
        // skip the empty option
        options: (field.options.slice(1) as ValidOption[]).map((option) => ({
          optionName: option.optionName,
          description: option.description,
          titleText: option.title?.text ?? '',
          titleOrder: option.title?.order ?? '',
          titlePriority: option.title?.priority ?? '',
        })) satisfies OptionSchema[] as [OptionSchema, ...OptionSchema[]],
        defaultValue:
          field.defaultValue === 0 || field.defaultValue === undefined
            ? ''
            : field.defaultValue - 1, // subtract 1 since empty option isn't shown
      };
      return selectDefault;
    }
  }
}

export const fieldForms = {
  checkbox: CheckboxFieldForm,
  number: NumberFieldForm,
  text: TextFieldForm,
  select: SelectFieldForm,
};

export function AddFieldPopover({
  addFieldBound,
}: Omit<AddFieldFormProps, 'mode'>) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={'outline'}>Add Field</Button>
      </PopoverTrigger>
      <PopoverContent>
        {fieldTypes.map((fieldType) => {
          const FieldForm = fieldForms[fieldType];
          return (
            <FieldForm key={fieldType} {...{ addFieldBound, mode: 'ADD' }} />
          );
        })}
      </PopoverContent>
    </Popover>
  );
}

interface AddFieldFormProps {
  addFieldBound: AddFieldBound;
  mode: 'ADD';
}
interface EditFieldFormProps<T extends keyof FieldMap> {
  editFieldBound: EditFieldBound<T>;
  uiField: FieldMap[T];
  mode: 'EDIT';
  isDialogOpen: boolean;
  setIsDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

/** @TODO avoid repetition */
function CheckboxFieldForm(
  props: AddFieldFormProps | EditFieldFormProps<'checkbox'>,
) {
  const form = useForm({
    defaultValues:
      props.mode === 'ADD'
        ? formDefaults['checkbox']
        : parseFieldIntoFormDefault(props.uiField),
    resolver: zodResolver(checkboxFormSchema),
  });

  async function onSubmit(data: CheckboxFormSchema) {
    const defaultValue = data.defaultValue;

    const newCheckboxField: FieldMap['checkbox'] = {
      type: 'checkbox',
      fieldName: data.fieldName,
      description: data.description,
      title: data.titleText
        ? {
            text: data.titleText,
            priority: data.titlePriority || undefined,
            order: data.titleOrder || undefined,
          }
        : undefined,
      value: defaultValue,
      defaultValue: defaultValue,
    };

    if (props.mode === 'ADD') {
      await props.addFieldBound({ newField: newCheckboxField });
      form.reset();
    } else {
      await props.editFieldBound({ newField: newCheckboxField });
      props.setIsDialogOpen(false);
      form.reset(parseFieldIntoFormDefault(newCheckboxField)); // reset to new values
    }
  }

  return (
    <Dialog
      {...(props.mode === 'EDIT'
        ? { open: props.isDialogOpen, onOpenChange: props.setIsDialogOpen }
        : {})}
    >
      {/* only show in ADD mode since edit dialog triggered from elsewhere */}
      {props.mode === 'ADD' && (
        <DialogTrigger asChild>
          <Button variant="outline">Add Checkbox Field</Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Checkbox Field Data</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="pb-2">
            <Controller
              control={form.control}
              name="fieldName"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Name</Label>
                    <Input {...field} id={field.name} required />
                  </Field>
                );
              }}
            />
            <Controller
              control={form.control}
              name="description"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Description</Label>
                    <Input {...field} id={field.name} required />
                  </Field>
                );
              }}
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Include Title</Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit">
                <Controller
                  control={form.control}
                  name="titleText"
                  render={({ field }) => {
                    return (
                      <Field>
                        <Label htmlFor={field.name}>Title Text</Label>
                        <Input {...field} id={field.name} />
                      </Field>
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titlePriority"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Priority"
                        optionArray={[...prioritiesHighToLow]}
                      />
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titleOrder"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Order"
                        optionArray={[...titleOrders]}
                      />
                    );
                  }}
                />
              </PopoverContent>
            </Popover>
            <Controller
              control={form.control}
              name="defaultValue"
              render={({ field }) => {
                return (
                  <Field orientation={'horizontal'}>
                    <Label htmlFor={field.name}>Default Value</Label>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      id={field.name}
                    />
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {props.mode === 'ADD' ? (
              <Button type="submit" disabled={form.formState.isSubmitting}>
                Add
              </Button>
            ) : (
              <Button
                type="submit"
                // disable if not modified
                disabled={
                  !form.formState.isDirty || form.formState.isSubmitting
                }
              >
                Save
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function extractFreeformFieldData(params: {
  data: SchemaMap['text'];
  fieldType: 'text';
}): FieldMap['text'];
function extractFreeformFieldData(params: {
  data: SchemaMap['number'];
  fieldType: 'number';
}): FieldMap['number'];
function extractFreeformFieldData({
  data,
  fieldType,
}: {
  data: SchemaMap['number' | 'text'];
  fieldType: 'text' | 'number';
}) {
  const defaultValue = {
    get text() {
      return (data as TextFormSchema).defaultValue; // assert since not inferred
    },
    get number() {
      return (data as NumberFormSchema).defaultValue;
    },
  };

  const newFreeformField: FieldMap[typeof fieldType] = {
    fieldName: data.fieldName,
    title: data.addToTitle
      ? {
          addToTitle: true,
          priority: data.titlePriority || undefined,
          order: data.titleOrder || undefined,
        }
      : undefined,
    ...(() =>
      fieldType === 'text'
        ? {
            type: 'text',
            value: defaultValue.text,
            defaultValue: defaultValue.text,
          }
        : {
            type: 'number',
            value: defaultValue.number,
            defaultValue: defaultValue.number,
          })(),
  };

  return newFreeformField;
}
function TextFieldForm(props: AddFieldFormProps | EditFieldFormProps<'text'>) {
  const form = useForm({
    defaultValues:
      props.mode === 'ADD'
        ? formDefaults['text']
        : parseFieldIntoFormDefault(props.uiField),
    resolver: zodResolver(textFormSchema),
  });

  async function onSubmit(data: TextFormSchema) {
    const newTextField = extractFreeformFieldData({
      data,
      fieldType: 'text',
    });

    if (props.mode === 'ADD') {
      await props.addFieldBound({
        newField: newTextField,
      });
      form.reset();
    } else {
      await props.editFieldBound({
        newField: newTextField,
      });
      props.setIsDialogOpen(false);
      form.reset(parseFieldIntoFormDefault(newTextField)); // reset to new values
    }
  }

  return (
    <Dialog
      {...(props.mode === 'EDIT'
        ? { open: props.isDialogOpen, onOpenChange: props.setIsDialogOpen }
        : {})}
    >
      {/* only show in ADD mode since edit dialog triggered from elsewhere */}
      {props.mode === 'ADD' && (
        <DialogTrigger asChild>
          <Button variant="outline">Add Text Field</Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Text Field Data</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="pb-2">
            <Controller
              control={form.control}
              name="fieldName"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Name</Label>
                    <Input {...field} id={field.name} required />
                  </Field>
                );
              }}
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Include Title</Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit">
                <Controller
                  control={form.control}
                  name="addToTitle"
                  render={({ field }) => {
                    return (
                      <Field orientation={'horizontal'}>
                        <Label htmlFor={field.name}>Add to Title</Label>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          id={field.name}
                        />
                      </Field>
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titlePriority"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Priority"
                        optionArray={[...prioritiesHighToLow]}
                      />
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titleOrder"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Order"
                        optionArray={[...titleOrders]}
                      />
                    );
                  }}
                />
              </PopoverContent>
            </Popover>
            <Controller
              control={form.control}
              name="defaultValue"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Default Value</Label>
                    <Input {...field} id={field.name} />
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {props.mode === 'ADD' ? (
              <Button type="submit" disabled={form.formState.isSubmitting}>
                Add
              </Button>
            ) : (
              <Button
                type="submit"
                // disable if not modified
                disabled={
                  !form.formState.isDirty || form.formState.isSubmitting
                }
              >
                Save
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
function NumberFieldForm(
  props: AddFieldFormProps | EditFieldFormProps<'number'>,
) {
  const form = useForm({
    defaultValues:
      props.mode === 'ADD'
        ? formDefaults['number']
        : parseFieldIntoFormDefault(props.uiField),
    resolver: zodResolver(numberFormSchema),
  });

  async function onSubmit(data: NumberFormSchema) {
    const newNumberField = extractFreeformFieldData({
      data,
      fieldType: 'number',
    });

    if (props.mode === 'ADD') {
      await props.addFieldBound({
        newField: newNumberField,
      });
      form.reset();
    } else {
      await props.editFieldBound({
        newField: newNumberField,
      });
      props.setIsDialogOpen(false);
      form.reset(parseFieldIntoFormDefault(newNumberField)); // reset to new values
    }
  }

  return (
    <Dialog
      {...(props.mode === 'EDIT'
        ? { open: props.isDialogOpen, onOpenChange: props.setIsDialogOpen }
        : {})}
    >
      {/* only show in ADD mode since edit dialog triggered from elsewhere */}
      {props.mode === 'ADD' && (
        <DialogTrigger asChild>
          <Button variant="outline">Add Number Field</Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Number Field Data</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="pb-2">
            <Controller
              control={form.control}
              name="fieldName"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Name</Label>
                    <Input {...field} id={field.name} required />
                  </Field>
                );
              }}
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Include Title</Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit">
                <Controller
                  control={form.control}
                  name="addToTitle"
                  render={({ field }) => {
                    return (
                      <Field orientation={'horizontal'}>
                        <Label htmlFor={field.name}>Add to Title</Label>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          id={field.name}
                        />
                      </Field>
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titlePriority"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Priority"
                        optionArray={[...prioritiesHighToLow]}
                      />
                    );
                  }}
                />
                <Controller
                  control={form.control}
                  name="titleOrder"
                  render={({ field }) => {
                    return (
                      <SelectWithEmptyOption
                        {...field}
                        onValueChange={field.onChange}
                        label="Title Order"
                        optionArray={[...titleOrders]}
                      />
                    );
                  }}
                />
              </PopoverContent>
            </Popover>
            <Controller
              control={form.control}
              name="defaultValue"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Default Value</Label>
                    <Input type="number" {...field} id={field.name} />
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {props.mode === 'ADD' ? (
              <Button type="submit" disabled={form.formState.isSubmitting}>
                Add
              </Button>
            ) : (
              <Button
                type="submit"
                // disable if not modified
                disabled={
                  !form.formState.isDirty || form.formState.isSubmitting
                }
              >
                Save
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
function SelectFieldForm(
  props: AddFieldFormProps | EditFieldFormProps<'select'>,
) {
  const form = useForm({
    defaultValues:
      props.mode === 'ADD'
        ? formDefaults['select']
        : parseFieldIntoFormDefault(props.uiField),
    resolver: zodResolver(selectFormSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'options',
  });
  function handleOptionRemove(index: number) {
    // reset defaultValue when removing to prevent shifting problems
    form.setValue('defaultValue', '');

    remove(index);
  }

  async function onSubmit(data: SelectFormSchema) {
    const defaultValue = (() => {
      if (data.defaultValue === '') return undefined;
      return data.defaultValue + 1; // add one since 0 is reserved for no-select
    })();

    // parse option fields
    const validOptions = data.options.map((optionField) => {
      return {
        description: optionField.description,
        optionName: optionField.optionName,
        title: optionField.titleText
          ? {
              text: optionField.titleText,
              priority: optionField.titlePriority || undefined,
              order: optionField.titleOrder || undefined,
            }
          : undefined,
      };
    }) satisfies ValidOption[] as [ValidOption, ...ValidOption[]]; // assert since zod ensures at least 1 element exists

    const newSelectField: FieldMap['select'] = {
      type: 'select',
      fieldName: data.fieldName,
      options: [emptyOption, ...validOptions],
      value: defaultValue ?? 0, // default to no-select
      defaultValue: defaultValue,
    };

    if (props.mode === 'ADD') {
      await props.addFieldBound({ newField: newSelectField });
      form.reset();
    } else {
      await props.editFieldBound({ newField: newSelectField });
      props.setIsDialogOpen(false);
      form.reset(parseFieldIntoFormDefault(newSelectField)); // reset to new values
    }
  }

  return (
    <Dialog
      {...(props.mode === 'EDIT'
        ? { open: props.isDialogOpen, onOpenChange: props.setIsDialogOpen }
        : {})}
    >
      {/* only show in ADD mode since edit dialog triggered from elsewhere */}
      {props.mode === 'ADD' && (
        <DialogTrigger asChild>
          <Button variant="outline">Add Select Field</Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Select Field Data</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="pb-2">
            <Controller
              control={form.control}
              name="fieldName"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Name</Label>
                    <Input {...field} id={field.name} required />
                  </Field>
                );
              }}
            />

            <FieldSeparator />

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                append(formDefaults.option);
              }}
            >
              <Plus />
              Add Option
            </Button>

            <Controller
              control={form.control}
              name="defaultValue"
              render={({ field }) => (
                <RadioGroup
                  className="max-h-[50vh] overflow-y-auto"
                  onValueChange={field.onChange}
                  value={String(field.value)}
                >
                  {fields.map((option, index) => {
                    return (
                      <div
                        key={option.id}
                        className="my-2 flex flex-col items-center gap-2 rounded border-4 border-black p-2"
                      >
                        <Controller
                          control={form.control}
                          name={`options.${index}.optionName`}
                          render={({ field }) => {
                            return (
                              <Field className="grid grid-cols-[auto_1fr]">
                                <Label htmlFor={field.name}>Option Name</Label>
                                <Input {...field} id={field.name} required />
                              </Field>
                            );
                          }}
                        />
                        <Controller
                          control={form.control}
                          name={`options.${index}.description`}
                          render={({ field }) => {
                            return (
                              <Field className="grid grid-cols-[auto_1fr]">
                                <Label htmlFor={field.name}>
                                  Option Description
                                </Label>
                                <Input {...field} id={field.name} required />
                              </Field>
                            );
                          }}
                        />
                        <div className="flex w-full flex-row justify-between">
                          {/* left-side */}
                          <div>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline">Include Title</Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-fit" align="start">
                                <Controller
                                  control={form.control}
                                  name={`options.${index}.titleText`}
                                  render={({ field }) => {
                                    return (
                                      <Field>
                                        <Label htmlFor={field.name}>
                                          Title Text
                                        </Label>
                                        <Input {...field} id={field.name} />
                                      </Field>
                                    );
                                  }}
                                />
                                <Controller
                                  control={form.control}
                                  name={`options.${index}.titlePriority`}
                                  render={({ field }) => {
                                    return (
                                      <SelectWithEmptyOption
                                        {...field}
                                        onValueChange={field.onChange}
                                        label="Title Priority"
                                        optionArray={[...prioritiesHighToLow]}
                                      />
                                    );
                                  }}
                                />
                                <Controller
                                  control={form.control}
                                  name={`options.${index}.titleOrder`}
                                  render={({ field }) => {
                                    return (
                                      <SelectWithEmptyOption
                                        {...field}
                                        onValueChange={field.onChange}
                                        label="Title Order"
                                        optionArray={[...titleOrders]}
                                      />
                                    );
                                  }}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          {/* right-side */}
                          <div className="flex flex-row gap-2">
                            <Field orientation={'horizontal'}>
                              <Label htmlFor={`radio-${option.id}`}>
                                Default
                              </Label>
                              <RadioGroupItem
                                id={`radio-${option.id}`}
                                /** @TODO when using indexes, removal could trigger leakage */
                                value={String(index)}
                              />
                            </Field>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              title="Remove option"
                              onClick={() => {
                                handleOptionRemove(index);
                              }}
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </RadioGroup>
              )}
            />
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {props.mode === 'ADD' ? (
              <Button type="submit" disabled={form.formState.isSubmitting}>
                Add
              </Button>
            ) : (
              <Button
                type="submit"
                // disable if not modified
                disabled={
                  !form.formState.isDirty || form.formState.isSubmitting
                }
              >
                Save
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SelectWithEmptyOption({
  name,
  label,
  optionArray,
  ...props
}: {
  name: string;
  label: string;
  optionArray: string[];
} & Parameters<typeof Select>[0]) {
  return (
    <Select name={name} {...props}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder={`Select ${label}`} />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          <SelectLabel>{label}</SelectLabel>
          <SelectItem value="">&nbsp;</SelectItem>
          {optionArray.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
