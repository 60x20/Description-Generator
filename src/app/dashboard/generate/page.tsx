'use client';

import { useState } from 'react';

import DescriptionPreview from './_sections/DescriptionPreview';
import FormSection from './_sections/FormSection';
import TitlePreview from './_sections/TitlePreview';
import {
  type SetNumberField,
  type FieldMatrix,
  type SetCheckboxField,
  type SetSelectField,
  type SetTextField,
  type AddField,
} from './_components/GeneratorComponents';

export default function Generate() {
  const [fieldMatrix, setFieldMatrix] = useState<FieldMatrix>([]);

  /** @TODO avoid repetition */
  const setCheckboxField: SetCheckboxField = ({ row, column, newValue }) => {
    /** @TODO avoid mutating; in a shallow copy, indexes still hold references */
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row][column].value = newValue;
    setFieldMatrix(newFieldMatrix);
  };
  const setTextField: SetTextField = ({ row, column, newValue }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row][column].value = newValue;
    setFieldMatrix(newFieldMatrix);
  };
  const setNumberField: SetNumberField = ({ row, column, newValue }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row][column].value = newValue;
    setFieldMatrix(newFieldMatrix);
  };
  const setSelectField: SetSelectField = ({ row, column, newValue }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row][column].value = newValue;
    setFieldMatrix(newFieldMatrix);
  };

  const addField: AddField = (params) => {
    const { row, newField, addNewRow } = params;
    const newFieldMatrix = [...fieldMatrix];
    if (addNewRow) {
      newFieldMatrix[row] = [newField];
    } else {
      const { column } = params;
      newFieldMatrix[row][column] = newField;
    }
    setFieldMatrix(newFieldMatrix);
  };
  return (
    <div className="flex flex-col gap-8 p-1">
      <FormSection
        {...{
          fieldMatrix,
          addField,
          setSelectField,
          setCheckboxField,
          setTextField,
          setNumberField,
        }}
      />
      <TitlePreview {...{ fieldMatrix }} />
      <DescriptionPreview {...{ fieldMatrix }} />
    </div>
  );
}
