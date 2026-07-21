'use client';

import { Field } from '@/components/ui/field';
import FieldContextMenu from './FieldContextMenu';
import type { GeneratorSelectProps } from './GeneratorComponents';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

/**
 * Adds the title and the description attached the to selected option,
 * with the first option always being no-select,
 * removes if unselected */
export default function GeneratorSelect({
  fieldName,
  value,
  field,
  options,
  setField,
  editField,
  removeField,
  row,
  column,
}: GeneratorSelectProps) {
  function changeHandler(val: string) {
    // save no-select ('') as 0
    setField({ row, column, newValue: Number(val || 0) });
  }

  return (
    <FieldContextMenu
      removeFieldBound={async () => {
        await removeField({ row, column });
      }}
      field={field}
      fieldType="select"
      editFieldBound={async ({ newField }) => {
        await editField({
          row,
          column,
          newField,
        });
      }}
    >
      <Field orientation="horizontal" className="w-fit">
        <Label htmlFor={`select-${row}-${column}`}>{fieldName}</Label>
        <Select
          name={fieldName}
          onValueChange={changeHandler}
          // render 0 as '' to trigger placeholder
          value={String(value || '')}
        >
          <SelectTrigger className="w-48" id={`select-${row}-${column}`}>
            <SelectValue placeholder={field.fieldName} />
          </SelectTrigger>

          <SelectContent position="popper">
            <SelectGroup>
              <SelectLabel>{fieldName}</SelectLabel>
              {options.map((option, index) =>
                option.optionName === null ? (
                  // make sure 0 has '' as value to trigger placeholder
                  <SelectItem key={'0'} value={''}>
                    &nbsp;
                  </SelectItem>
                ) : (
                  <SelectItem key={index} value={String(index)}>
                    {option.optionName}
                  </SelectItem>
                ),
              )}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </FieldContextMenu>
  );
}
