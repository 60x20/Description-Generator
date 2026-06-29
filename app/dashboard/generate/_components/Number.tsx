'use client';

import type { GeneratorNumberProps } from './GeneratorComponents';

/** Adds the input as title and description if inserted, removes if input is empty */
export default function GeneratorNumber({
  fieldName,
  value,
  setField,
  row,
  column,
}: GeneratorNumberProps) {
  function changeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setField({ row, column, newValue: e.target.valueAsNumber });
  }

  return (
    <>
      <label>
        {fieldName}
        <input type="number" onChange={changeHandler} value={value} />
      </label>
    </>
  );
}
