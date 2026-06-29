'use client';

import { useState } from 'react';

import DescriptionPreview from './_components/DescriptionPreview';
import FormSection from './_components/FormSection';
import TitlePreview from './_components/TitlePreview';
import type { FieldMatrix } from './_components/GeneratorComponents';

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
  ],
];

export default function Generate() {
  const [fieldMatrix, setFieldMatrix] =
    useState<FieldMatrix>(initialFieldMatrix);

  const setField: SetField = ({ row, column, newValue }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row][column].value = newValue;
    setFieldMatrix(newFieldMatrix);
  };

  return (
    <div className="flex flex-col gap-8 p-1">
      <FormSection {...{ fieldMatrix, setField }} />
      <TitlePreview {...{ fieldMatrix }} />
      <DescriptionPreview {...{ fieldMatrix }} />
    </div>
  );
}

export type SetField = (params: {
  row: number;
  column: number;
  newValue: boolean;
}) => void;
