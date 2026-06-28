'use client';

import type { SetField } from '../page';

interface GeneratorCheckboxProps {
  fieldName: string;
  value: boolean;
  setField: SetField;
  row: number;
  column: number;
}

/** Adds the title and the description if checked, removes if unchecked */
export default function GeneratorCheckbox({
  fieldName,
  value,
  setField,
  row,
  column,
}: GeneratorCheckboxProps) {
  function changeHandler() {
    setField({ row, column, newValue: !value });
  }

  return (
    <>
      <label>
        {fieldName}
        <input type="checkbox" onChange={changeHandler} checked={value} />
      </label>
    </>
  );
}
