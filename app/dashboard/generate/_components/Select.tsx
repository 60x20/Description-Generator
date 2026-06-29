'use client';

import type { GeneratorSelectProps } from './GeneratorComponents';

/**
 * Adds the title and the description attached the to selected option,
 * with the first option always being no-select,
 * removes if unselected */
export default function GeneratorSelect({
  fieldName,
  value,
  options,
  setField,
  row,
  column,
}: GeneratorSelectProps) {
  function changeHandler(e: React.ChangeEvent<HTMLSelectElement>) {
    setField({ row, column, newValue: Number(e.target.value) });
  }

  return (
    <>
      <label>
        {fieldName}
        <select onChange={changeHandler} value={value}>
          {options.map((option, index) => {
            return (
              <option key={index} value={index}>
                {option.optionName}
              </option>
            );
          })}
        </select>
      </label>
    </>
  );
}
