'use client';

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
    setField({ row, column, newValue: Number(val) });
  }

  return (
    <FieldContextMenu
      removeFieldBound={async () => {
        await removeField({ row, column });
      }}
      field={field}
      fieldType="select"
      editFieldBound={async ({ newField, defaultValue }) => {
        await editField({
          row,
          column,
          newField,
          defaultValue,
        });
      }}
    >
      <Select
        name={fieldName}
        onValueChange={changeHandler}
        value={String(value)}
      >
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            <SelectLabel>{fieldName}</SelectLabel>
            {options.map((option, index) =>
              option.optionName === null ? (
                <SelectItem key={'0'} value={'0'}>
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
    </FieldContextMenu>
  );
}
