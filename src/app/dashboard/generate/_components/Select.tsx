'use client';

import FieldContextMenu from './FieldContextMenu';
import type { GeneratorSelectProps } from './GeneratorComponents';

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
  function changeHandler(e: React.ChangeEvent<HTMLSelectElement>) {
    setField({ row, column, newValue: Number(e.target.value) });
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
      <label>
        {fieldName}
        <select
          onChange={changeHandler}
          value={value}
          onContextMenu={(e) => {
            e.stopPropagation(); // context menu shouldn't trigger on contained fields
          }}
        >
          {options.map((option, index) => {
            return (
              <option key={index} value={index}>
                {option.optionName}
              </option>
            );
          })}
        </select>
      </label>
    </FieldContextMenu>
  );
}
