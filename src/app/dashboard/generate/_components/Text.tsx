'use client';

import FieldContextMenu from './FieldContextMenu';
import type { GeneratorTextProps } from './GeneratorComponents';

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
      <label>
        {fieldName}
        <input
          type="Text"
          onChange={changeHandler}
          value={value}
          onContextMenu={(e) => {
            e.stopPropagation(); // context menu shouldn't trigger on contained fields
          }}
        />
      </label>
    </FieldContextMenu>
  );
}
