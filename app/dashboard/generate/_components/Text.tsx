'use client';

import type { GeneratorTextProps } from './GeneratorComponents';

/** Adds the input as title and description if inserted, removes if input is empty */
export default function GeneratorText({
  fieldName,
  value,
  setField,
  row,
  column,
}: GeneratorTextProps) {
  function changeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setField({ row, column, newValue: e.target.value });
  }

  return (
    <>
      <label>
        {fieldName}
        <input type="Text" onChange={changeHandler} value={value} />
      </label>
    </>
  );
}
