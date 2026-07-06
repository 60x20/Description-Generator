'use client';

import { useState } from 'react';
import {
  type FieldMap,
  fieldTypes,
  type Priorities,
  prioritiesHighToLow,
  type UiField,
  titleOrders,
  type TitleOrders,
  type AddFieldBound,
  emptyOption as emptySelectFieldOption,
  type ValidOption,
} from './GeneratorComponents';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface AddGeneratorProps {
  addFieldBound: AddFieldBound;
}

/** adds a new field */
export default function AddGenerator({ addFieldBound }: AddGeneratorProps) {
  const [fieldType, setFieldType] = useState<UiField['type'] | ''>(''); // value for empty option

  const [showAddMenu, setShowAddMenu] = useState(false);

  return (
    <div>
      {/** @TODO trigger popup/popover */}
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          setShowAddMenu(!showAddMenu);
        }}
      >
        Add New Field
      </Button>
      {showAddMenu && (
        <>
          <label>
            type
            <select
              name="field-type"
              value={fieldType}
              onChange={(e) => {
                setFieldType(e.target.value as UiField['type']);
              }}
            >
              {emptyOption}
              {fieldTypes.map((fieldType) => {
                return (
                  <option key={fieldType} value={fieldType}>
                    {fieldType}
                  </option>
                );
              })}
            </select>
          </label>
          {fieldType &&
            (() => {
              switch (fieldType) {
                case 'checkbox':
                  return <AddCheckboxField {...{ addFieldBound }} />;
                case 'text':
                  return (
                    <AddFreeformField
                      {...{ addFieldBound, fieldType: 'text' }}
                    />
                  );
                case 'number':
                  return (
                    <AddFreeformField
                      {...{ addFieldBound, fieldType: 'number' }}
                    />
                  );
                case 'select':
                  return <AddSelectField {...{ addFieldBound }} />;
              }
            })()}
        </>
      )}
    </div>
  );
}

function AddCheckboxField({ addFieldBound }: AddGeneratorProps) {
  const [includeTitle, setIncludeTitle] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const defaultValue = Boolean(formData.get('default-value') as 'on' | null);

    const newCheckboxField: FieldMap['checkbox'] = {
      type: 'checkbox',
      fieldName: formData.get('field-name') as string,
      description: formData.get('description') as string,
      title: includeTitle
        ? {
            text: formData.get('title-text') as string,
            priority:
              // empty string for no-select
              (formData.get('title-priority') as Priorities | '' | null) ||
              'low',
            order:
              (formData.get('title-order') as TitleOrders | '' | null) || 'mid',
          }
        : undefined,
      value: defaultValue,
    };

    e.currentTarget.reset(); // execute before to ensure e.currentTarget exists since async

    await addFieldBound({ newField: newCheckboxField, defaultValue });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-gray-200">
      <label>
        name
        <input type="text" name="field-name" required />
      </label>
      <label>
        description
        <input type="text" name="description" required />
      </label>
      <div>
        <label>
          include title
          <input
            type="checkbox"
            checked={includeTitle}
            onChange={() => {
              setIncludeTitle(!includeTitle);
            }}
          />
        </label>
        {includeTitle && (
          <div className="bg-gray-100">
            <label>
              title text
              <input type="text" name="title-text" required />
            </label>
            <SelectWithEmptyOption
              name="title-priority"
              optionArray={[...prioritiesHighToLow]}
            />
            <SelectWithEmptyOption
              name="title-order"
              optionArray={[...titleOrders]}
            />
          </div>
        )}
      </div>
      <label>
        default value
        <input type="checkbox" name="default-value" />
      </label>
      <Button type="submit" className="w-fit">
        Submit
      </Button>
    </form>
  );
}
/** @TODO avoid repetition */
function AddFreeformField({
  addFieldBound,
  fieldType,
}: AddGeneratorProps & { fieldType: 'number' | 'text' }) {
  const [includeTitle, setIncludeTitle] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const defaultValue = {
      get text() {
        return (formData.get('default-value') as string | null) ?? undefined;
      },
      get number() {
        return (() => {
          const defaultValue = formData.get('default-value');
          if (defaultValue === null) return undefined;
          return Number(defaultValue);
        })();
      },
    };

    const newFreeformField: FieldMap[typeof fieldType] = {
      fieldName: formData.get('field-name') as string,
      title: includeTitle
        ? {
            addToTitle: true,
            priority:
              // empty string for no-select
              (formData.get('title-priority') as Priorities | '' | null) ||
              'low',
            order:
              (formData.get('title-order') as TitleOrders | '' | null) || 'mid',
          }
        : undefined,
      ...(() =>
        fieldType === 'text'
          ? {
              type: 'text',
              value: defaultValue.text ?? '',
            }
          : {
              type: 'number',
              value: defaultValue.number ?? '',
            })(),
    };

    e.currentTarget.reset(); // execute before to ensure e.currentTarget exists since async

    await addFieldBound({
      newField: newFreeformField,
      defaultValue: defaultValue[fieldType],
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-gray-200">
      <label>
        name
        <input type="text" name="field-name" required />
      </label>
      <div>
        <label>
          include title
          <input
            type="checkbox"
            checked={includeTitle}
            onChange={() => {
              setIncludeTitle(!includeTitle);
            }}
          />
        </label>
        {includeTitle && (
          <div className="bg-gray-100">
            <SelectWithEmptyOption
              name="title-priority"
              optionArray={[...prioritiesHighToLow]}
            />
            <SelectWithEmptyOption
              name="title-order"
              optionArray={[...titleOrders]}
            />
          </div>
        )}
      </div>
      <label>
        default value
        <input type={fieldType} name="default-value" />
      </label>
      <Button type="submit" className="w-fit">
        Submit
      </Button>
    </form>
  );
}

function AddSelectField({ addFieldBound }: AddGeneratorProps) {
  const [includeTitle, setIncludeTitle] = useState(false);
  const [newOptionMenu, setNewOptionMenu] = useState(false);

  const [options, setOptions] = useState<ValidOption[]>([]);

  function addOption(newOption: ValidOption) {
    setOptions([...options, newOption]);
  }
  function removeOption(optionIndex: number) {
    const newOptions = [...options];
    newOptions.splice(optionIndex, 1);
    setOptions(newOptions);
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const defaultValue = (() => {
      const defaultValue = formData.get('default-value');
      if (defaultValue === null) return undefined;
      return Number(defaultValue) + 1; // add one since 0 is reserved for no-select
    })();

    const newSelectField: FieldMap['select'] = {
      type: 'select',
      fieldName: formData.get('field-name') as string,
      /** @TODO make sure at least 1 option exists */
      options: [emptySelectFieldOption, ...options],
      value: defaultValue ?? 0, // default to no-select
    };

    e.currentTarget.reset(); // execute before to ensure e.currentTarget exists since async

    await addFieldBound({
      newField: newSelectField,
      defaultValue: defaultValue,
    });
  }

  function handleNewOptionSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const newOption: ValidOption = {
      optionName: formData.get('option-name') as string,
      description: formData.get('description') as string,
      title: includeTitle
        ? {
            text: formData.get('title-text') as string,
            priority:
              // empty string for no-select
              (formData.get('title-priority') as Priorities | '' | null) ||
              'low',
            order:
              (formData.get('title-order') as TitleOrders | '' | null) || 'mid',
          }
        : undefined,
    };

    addOption(newOption);

    e.currentTarget.reset();
    /** @TODO move into its own component and use a key */
    setNewOptionMenu(false);
    setIncludeTitle(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col bg-gray-200">
        <label>
          name
          <input type="text" name="field-name" required />
        </label>
        <div>
          {/** @TODO render more beautifully  */}
          options:
          <div className="flex flex-col gap-1">
            {options.map((option, i) => {
              return (
                <p key={i} className="bg-gray-100">
                  <span>name {option.optionName}, </span>
                  <span>description {option.description}, </span>
                  {option.title && (
                    <>
                      <span>{option.title.text}</span>
                      {option.title.priority && (
                        <span>priority: {option.title.priority}, </span>
                      )}
                      {option.title.order && (
                        <span>order: {option.title.order}</span>
                      )}
                    </>
                  )}
                  <label>
                    Default
                    <input type="radio" name="default-value" value={i} />
                  </label>
                  <Button
                    variant="destructive"
                    type="button"
                    onClick={() => {
                      removeOption(i);
                    }}
                  >
                    Delete
                    <Trash2 />
                  </Button>
                </p>
              );
            })}
          </div>
          <Button
            type="button"
            onClick={() => {
              setNewOptionMenu(!newOptionMenu);
            }}
            className="w-fit"
          >
            add new option
          </Button>
        </div>
        <Button type="submit" className="w-fit">
          Submit
        </Button>
      </form>
      {/* for adding options */}
      {newOptionMenu && (
        <form onSubmit={handleNewOptionSubmit}>
          <label>
            name
            <input type="text" name="option-name" required />
          </label>
          <label>
            description
            <input type="text" name="description" required />
          </label>
          <div>
            <label>
              include title
              <input
                type="checkbox"
                checked={includeTitle}
                onChange={() => {
                  setIncludeTitle(!includeTitle);
                }}
              />
            </label>
            {includeTitle && (
              <div className="bg-gray-100">
                <label>
                  title text
                  <input type="text" name="title-text" required />
                </label>
                <SelectWithEmptyOption
                  name="title-priority"
                  optionArray={[...prioritiesHighToLow]}
                />
                <SelectWithEmptyOption
                  name="title-order"
                  optionArray={[...titleOrders]}
                />
              </div>
            )}
          </div>
          <Button type="submit" className="w-fit">
            Submit
          </Button>
        </form>
      )}
    </>
  );
}

function SelectWithEmptyOption({
  name,
  optionArray,
}: {
  name: string;
  optionArray: string[];
}) {
  return (
    <label>
      {name}
      <select name={name} defaultValue="">
        {emptyOption};
        {optionArray.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
const emptyOption = <option value=""></option>;
