'use client';

import { useState } from 'react';

import DescriptionPreview from './_sections/DescriptionPreview';
import FormSection from './_sections/FormSection';
import TitlePreview from './_sections/TitlePreview';
import {
  emptyOption,
  type SetNumberField,
  type FieldMatrix,
  type SetCheckboxField,
  type SetSelectField,
  type SetTextField,
  type AddField,
} from './_components/GeneratorComponents';

/** @TODO get data from database */
const initialFieldMatrix: FieldMatrix = [
  [
    {
      fieldName: 'hasBalcony',
      description: 'It has a balcony.',
      title: { text: 'BALCONY' },
      type: 'checkbox',
    },
    {
      fieldName: 'hasRefrigerator',
      description: 'It has a refrigerator.',
      title: { text: 'REFRIGERATOR' },
      type: 'checkbox',
    },
  ],
  [
    {
      fieldName: 'isVacant',
      description: "It's vacant.",
      title: { text: 'VACANT' },
      type: 'checkbox',
    },
    {
      fieldName: 'heatingSystem',
      type: 'select',
      options: [
        emptyOption,
        {
          optionName: 'Electric',
          description: 'It has electric heating.',
          title: { text: 'ELECTRIC HEATING' },
        },
        {
          optionName: 'Coal',
          description: 'It uses coal for heating.',
          title: { text: 'COAL HEATING' },
        },
      ],
    },
  ],
  [
    {
      fieldName: 'Area',
      title: { addToTitle: true },
      type: 'number',
    },
    {
      fieldName: 'Location',
      title: { addToTitle: true },
      type: 'text',
    },
  ],
];

export default function Generate() {
  const [fieldMatrix, setFieldMatrix] =
    useState<FieldMatrix>(initialFieldMatrix);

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
