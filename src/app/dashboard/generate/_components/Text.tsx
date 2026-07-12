'use client';

import { Field } from '@/components/ui/field';
import FieldContextMenu from './FieldContextMenu';
import type { GeneratorTextProps } from './GeneratorComponents';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

/** Adds the input as title and description if inserted, removes if input is empty */
export default function GeneratorText({
  fieldName,
  value,
  field,
  setField,
  editField,
  removeField,
  row,
  column,
}: GeneratorTextProps) {
  function changeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setField({ row, column, newValue: e.target.value });
  }

  return (
    <FieldContextMenu
      removeFieldBound={async () => {
        await removeField({ row, column });
      }}
      field={field}
      fieldType="text"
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
          id={`text-${row}-${column}`}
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
