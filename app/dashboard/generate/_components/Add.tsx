'use client';

import { useState } from 'react';
import {
  type FieldMap,
  fieldTypes,
  type Priorities,
  prioritiesHighToLow,
  type AddField,
  type AnyField,
  type FieldCoords,
  titleOrders,
  type TitleOrders,
} from './GeneratorComponents';
import { Button } from '@/components/ui/button';

interface AddGeneratorProps extends FieldCoords {
  addField: AddField;
}

/** adds a new field */
export default function AddGenerator({
  addField,
  row,
  column,
}: AddGeneratorProps) {
  const [fieldType, setFieldType] = useState<AnyField['type'] | ''>(''); // value for empty option

  const [showAddMenu, setShowAddMenu] = useState(false);

  return (
    <div>
      {/** @TODO trigger popup/popover */}
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          setShowAddMenu(!showAddMenu);
        }}
      >
        Add New Field
      </Button>
      {showAddMenu && (
        <>
          <label>
            type
            <select
              name="field-type"
              value={fieldType}
              onChange={(e) => {
                setFieldType(e.target.value as AnyField['type']);
              }}
            >
              {emptyOption}
              {fieldTypes.map((fieldType) => {
                return (
                  <option key={fieldType} value={fieldType}>
                    {fieldType}
                  </option>
                );
              })}
            </select>
          </label>
          {fieldType &&
            (() => {
              switch (fieldType) {
                case 'checkbox':
                  return <AddCheckboxField {...{ row, column, addField }} />;
            })()}
        </>
      )}
    </div>
  );
}

function AddCheckboxField({ addField, row, column }: AddGeneratorProps) {
  const [includeTitle, setIncludeTitle] = useState(false);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const newCheckboxField: FieldMap['checkbox'] = {
      type: 'checkbox',
      fieldName: formData.get('field-name') as string,
      description: formData.get('description') as string,
      title: includeTitle
        ? {
            text: formData.get('title-text') as string,
            priority:
              // empty string for no-select
              (formData.get('title-priority') as Priorities | '' | null) ||
              'low',
            order:
              (formData.get('title-order') as TitleOrders | '' | null) || 'mid',
          }
        : undefined,
      /** @TODO handle default values */
      defaultValue:
        (formData.get('default-value') as boolean | null) ?? undefined,
    };

    addField({ row, column, newField: newCheckboxField });

    e.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-gray-200">
      <label>
        name
        <input type="text" name="field-name" required />
      </label>
      <label>
        description
        <input type="text" name="description" required />
      </label>
      <div>
        <label>
          include title
          <input
            type="checkbox"
            checked={includeTitle}
            onChange={() => {
              setIncludeTitle(!includeTitle);
            }}
          />
        </label>
        {includeTitle && (
          <div className="bg-gray-100">
            <label>
              title text
              <input type="text" name="title-text" required />
            </label>
            <SelectWithEmptyOption
              name="title-priority"
              optionArray={[...prioritiesHighToLow]}
            />
            <SelectWithEmptyOption
              name="title-order"
              optionArray={[...titleOrders]}
            />
          </div>
        )}
      </div>
      <label>
        default value
        <input type="checkbox" name="default-value" />
      </label>
      <Button type="submit" className="w-fit">
        Submit
      </Button>
    </form>
  );
}
function SelectWithEmptyOption({
  name,
  optionArray,
}: {
  name: string;
  optionArray: string[];
}) {
  return (
    <label>
      {name}
      <select name={name} defaultValue="">
        {emptyOption};
        {optionArray.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
const emptyOption = <option value=""></option>;
