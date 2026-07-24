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
import { Separator } from '@/components/ui/separator';

// actions
import addFieldToDbAction from '@/lib/actions/addFieldToDbAction';
import removeFieldFromDbAction from '@/lib/actions/removeFieldFromDbAction';
import editFieldInDbAction from '@/lib/actions/editFieldInDbAction';
import updateUserPreferencesAction from '@/lib/actions/updateUserPreferencesAction';

interface GenerateProps {
  /** will be altered on the UI, without saving to DB */
  initialFieldMatrix: FieldMatrix;
  maxTitleSizeDB?: number;
}
export default function Generate({
  initialFieldMatrix,
  maxTitleSizeDB = 100,
}: GenerateProps) {
  const [fieldMatrix, setFieldMatrix] =
    useState<FieldMatrix>(initialFieldMatrix);

  const [maxTitleSize, setMaxTitleSize] = useState(maxTitleSizeDB);
  async function updateMaxTitleSize(newMaxTitleSize: number) {
    setMaxTitleSize(newMaxTitleSize);
    await updateUserPreferencesAction({ maxTitleSize: newMaxTitleSize });
  }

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
    const { row, newField, addNewRow } = params;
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
  }) => {
    const newFieldMatrix = [...fieldMatrix];
    newFieldMatrix[row]![column] = newField;

    await editFieldInDbAction({
      row,
      column,
      uiFieldData: newField,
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
      <TitlePreview {...{ fieldMatrix, maxTitleSize, updateMaxTitleSize }} />
      <Separator />
      <DescriptionPreview {...{ fieldMatrix }} />
    </div>
  );
}
