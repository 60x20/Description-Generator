'use client';

import FieldContextMenu from './FieldContextMenu';
import type { GeneratorCheckboxProps } from './GeneratorComponents';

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
      <label>
        {fieldName}
        <input
          type="checkbox"
          onChange={changeHandler}
          onContextMenu={(e) => {
            e.stopPropagation(); //context menu shouldn't trigger on
          }}
          checked={value}
        />
      </label>
    </FieldContextMenu>
  );
}
