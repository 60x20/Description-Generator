'use client';

import { useState } from 'react';

import DescriptionPreview from './DescriptionPreview';
import FormBuilder from './FormBuilder';
import TitlePreview from './TitlePreview';
import {
  type FieldMatrix,
  type SetField,
  type AddField,
  type RemoveField,
  type EditField,
  type FieldMap,
} from '../_components/GeneratorComponents';

// actions
import addFieldToDbAction from '@/lib/actions/addFieldToDbAction';
import removeFieldFromDbAction from '@/lib/actions/removeFieldFromDbAction';
import editFieldInDbAction from '@/lib/actions/editFieldInDbAction';
import { Separator } from '@/components/ui/separator';

interface GenerateProps {
  /** will be altered on the UI, without saving to DB */
  initialFieldMatrix: FieldMatrix;
}
export default function Generate({ initialFieldMatrix }: GenerateProps) {
  const [fieldMatrix, setFieldMatrix] =
    useState<FieldMatrix>(initialFieldMatrix);

  const setField: SetField<'checkbox' | 'text' | 'number' | 'select'> = ({
    row,
    column,
    newValue,
  }) => {
    /** @TODO avoid mutating; in a shallow copy, indexes still hold references */
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row]![column]!.value = newValue;
    setFieldMatrix(newFieldMatrix);
  };

  const addField: AddField = async (params) => {
    const { row, newField, addNewRow, defaultValue } = params;
    const newFieldMatrix = [...fieldMatrix];
    if (addNewRow) {
      newFieldMatrix[row] = [newField];
    } else {
      const { column } = params;
      newFieldMatrix[row]![column] = newField;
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
    /** @TODO prefer using IDs and keeping row/column inside the field rather than deriving to avoid shifting problems */
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row]![column] = undefined; // avoid shifting by setting to undefined
    // remove the row if it's emptied
    if (newFieldMatrix[row]!.every((el) => el === undefined))
      newFieldMatrix[row] = undefined;

    await removeFieldFromDbAction({ row, column });

    setFieldMatrix(newFieldMatrix);
  };

  const editField: EditField<keyof FieldMap> = async ({
    row,
    column,
    newField,
    defaultValue,
  }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row]![column] = newField;

    await editFieldInDbAction({
      row,
      column,
      uiFieldData: newField,
      defaultValue,
    });

    setFieldMatrix(newFieldMatrix);
  };

  return (
    <div className="flex flex-col gap-4 p-1">
      <FormBuilder
        {...{
          fieldMatrix,
          addField,
          removeField,
          editField,
          setField,
        }}
      />
      <Separator />
      <TitlePreview {...{ fieldMatrix }} />
      <Separator />
      <DescriptionPreview {...{ fieldMatrix }} />
    </div>
  );
}
