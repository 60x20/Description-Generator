'use client';

import { Label } from '@/components/ui/label';
import FieldContextMenu from './FieldContextMenu';
import type { GeneratorCheckboxProps } from './GeneratorComponents';
import { Field } from '@/components/ui/field';
import { Checkbox } from '@/components/ui/checkbox';

/** Adds the title and the description if checked, removes if unchecked */
export default function GeneratorCheckbox({
  fieldName,
  value,
  field,
  setField,
  editField,
  removeField,
  row,
  column,
}: GeneratorCheckboxProps) {
  function changeHandler() {
    setField({ row, column, newValue: !value });
  }

  return (
    <FieldContextMenu
      removeFieldBound={async () => {
        await removeField({ row, column });
      }}
      field={field}
      fieldType="checkbox"
      editFieldBound={async ({ newField, defaultValue }) => {
        await editField({
          row,
          column,
          newField,
          defaultValue,
        });
      }}
    >
      <Field orientation={'horizontal'} className="w-fit">
        <Label htmlFor={`checkbox-${row}-${column}`}>{fieldName}</Label>
        <Checkbox
          checked={value}
          onCheckedChange={changeHandler}
          id={`checkbox-${row}-${column}`}
          onContextMenu={(e) => {
            e.stopPropagation(); //context menu shouldn't trigger on
          }}
        />
      </Field>
    </FieldContextMenu>
  );
}
