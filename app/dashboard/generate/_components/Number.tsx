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
    setField({
      row,
      column,
      newValue: convertNaNToEmptyString(e.target.valueAsNumber), // convert to empty string to allow deletion
    });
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

function convertNaNToEmptyString(num: number) {
  return Number.isNaN(num) ? '' : num;
}
