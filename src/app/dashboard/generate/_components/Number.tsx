'use client';

import { Field } from '@/components/ui/field';
import FieldContextMenu from './FieldContextMenu';
import type { GeneratorNumberProps } from './GeneratorComponents';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

/** Adds the input as title and description if inserted, removes if input is empty */
export default function GeneratorNumber({
  fieldName,
  value,
  field,
  setField,
  editField,
  removeField,
  row,
  column,
}: GeneratorNumberProps) {
  function changeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setField({
      row,
      column,
      newValue: convertNaNToEmptyString(e.target.valueAsNumber), // convert to empty string to allow deletion
    });
  }

  return (
    <FieldContextMenu
      removeFieldBound={async () => {
        await removeField({ row, column });
      }}
      field={field}
      fieldType="number"
      editFieldBound={async ({ newField, defaultValue }) => {
        await editField({
          row,
          column,
          newField,
          defaultValue,
        });
      }}
    >
      <Field orientation="horizontal" className="w-fit">
        <Label htmlFor={`number-${row}-${column}`}>{fieldName}</Label>
        <Input
          type="number"
          id={`number-${row}-${column}`}
          onChange={changeHandler}
          value={value}
          onContextMenu={(e) => {
            e.stopPropagation(); // context menu shouldn't trigger on contained fields
          }}
        />
      </Field>
    </FieldContextMenu>
  );
}

export function convertNaNToEmptyString(num: number) {
  return Number.isNaN(num) ? '' : num;
}
