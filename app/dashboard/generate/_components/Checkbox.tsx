'use client';

import type { GeneratorComponentProps } from './GeneratorComponents';

interface GeneratorCheckboxProps extends GeneratorComponentProps {
  value: boolean;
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
