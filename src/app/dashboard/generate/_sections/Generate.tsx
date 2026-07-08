'use client';

import { useState } from 'react';

import DescriptionPreview from './DescriptionPreview';
import FormSection from './FormSection';
import TitlePreview from './TitlePreview';
import {
  type SetNumberField,
  type FieldMatrix,
  type SetCheckboxField,
  type SetSelectField,
  type SetTextField,
  type AddField,
  type RemoveField,
} from '../_components/GeneratorComponents';
import addFieldToDbAction from '@/lib/actions/addFieldToDbAction';
import removeFieldFromDbAction from '@/lib/actions/removeFieldFromDbAction';

interface GenerateProps {
  /** will be altered on the UI, without saving to DB */
  initialFieldMatrix: FieldMatrix;
}
export default function Generate({ initialFieldMatrix }: GenerateProps) {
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

  const addField: AddField = async (params) => {
    const { row, newField, addNewRow, defaultValue } = params;
    const newFieldMatrix = [...fieldMatrix];
    if (addNewRow) {
      newFieldMatrix[row] = [newField];
    } else {
      const { column } = params;
      newFieldMatrix[row][column] = newField;
    }

    await addFieldToDbAction({
      row,
      column: 'column' in params ? params.column : 0,
      uiFieldData: newField,
      defaultValue,
    });

    setFieldMatrix(newFieldMatrix);
  };

  const removeField: RemoveField = async ({ row, column }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row].splice(column, 1);
    // remove the row if it's emptied
    if (newFieldMatrix[row].length === 0) newFieldMatrix.splice(row, 1);

    await removeFieldFromDbAction({ row, column });

    setFieldMatrix(newFieldMatrix);
  };

  return (
    <div className="flex flex-col gap-8 p-1">
      <FormSection
        {...{
          fieldMatrix,
          addField,
          removeField,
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
