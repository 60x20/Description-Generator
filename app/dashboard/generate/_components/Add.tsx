'use client';

import { useState } from 'react';
import {
  type FieldMap,
  fieldTypes,
  type Priorities,
  prioritiesHighToLow,
  type AnyField,
  titleOrders,
  type TitleOrders,
  type AddFieldBound,
} from './GeneratorComponents';
import { Button } from '@/components/ui/button';

interface AddGeneratorProps {
  addFieldBound: AddFieldBound;
}

/** adds a new field */
export default function AddGenerator({ addFieldBound }: AddGeneratorProps) {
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
                  return <AddCheckboxField {...{ addFieldBound }} />;
                case 'text':
                  return <AddTextField {...{ addFieldBound }} />;
            })()}
        </>
      )}
    </div>
  );
}

function AddCheckboxField({ addFieldBound }: AddGeneratorProps) {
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
      defaultValue: Boolean(formData.get('default-value') as 'on' | null),
    };

    addFieldBound(newCheckboxField);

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
/** @TODO avoid repetition */
function AddTextField({ addFieldBound }: AddGeneratorProps) {
  const [includeTitle, setIncludeTitle] = useState(false);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const newTextField: FieldMap['text'] = {
      type: 'text',
      fieldName: formData.get('field-name') as string,
      title: includeTitle
        ? {
            addToTitle: true,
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
        (formData.get('default-value') as string | null) ?? undefined,
    };

    addFieldBound(newTextField);

    e.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-gray-200">
      <label>
        name
        <input type="text" name="field-name" required />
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
        <input type="text" name="default-value" />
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
