export type FieldMatrix = AnyField[][];

export const prioritiesHighToLow = ['high', 'mid', 'low'] as const;
export type Priorities = (typeof prioritiesHighToLow)[number];

export const titleOrders = ['left', 'mid', 'right'] as const;
export type TitleOrders = (typeof titleOrders)[number];

// export type Title = TitleWithText | FreeformTitle;
interface TitleProperties {
  /** whether to place */
  priority?: Priorities;
  /** where to place
   * @TODO add 'leftmost' | 'rightmost'
   * */
  order?: TitleOrders;
}
/** used when title text is pre-supplied */
export interface TitleWithText extends TitleProperties {
  text: string;
}
/** used when title text is input itself */
interface FreeformTitle extends TitleProperties {
  addToTitle: boolean;
}

/** All data related to a form field to generate text and render a generator component */
interface FieldBase {
  fieldName: string;
  type: keyof FieldMap;
  value?: FieldMap[keyof FieldMap]['value'];
}

/** @TODO rename to UiCheckboxField for separation of concerns with database */
interface CheckboxField extends FieldBase {
  type: 'checkbox';
  value: boolean;
  description: string;
  title?: TitleWithText;
}

interface TextField extends FieldBase {
  type: 'text';
  /** `''` string for no-input */
  value?: string;
  defaultValue?: string;
  title?: FreeformTitle;
}

interface EmptyOption {
  optionName: null;
}
/** @TODO maybe prefer an option with `''` as value, and re-type SelectField['value'] as (number | '')  */
export const emptyOption: EmptyOption = {
  optionName: null,
} as const;
export interface ValidOption {
  optionName: string;
  description: string;
  title?: TitleWithText;
}
interface SelectField extends FieldBase {
  type: 'select';
  /** selected option index */
  value?: number;
  defaultValue?: number;
  options: [EmptyOption, ...ValidOption[]];
}

interface NumberField extends FieldBase {
  type: 'number';
  /** `''` string for no-input */
  value?: number | '';
  defaultValue?: number;
  title?: FreeformTitle;
}

export const fieldTypes = [
  'checkbox',
  'text',
  'number',
  'select',
] as const satisfies (keyof FieldMap)[];
export type AnyField = FieldMap[keyof FieldMap];
export interface FieldMap {
  checkbox: CheckboxField;
  text: TextField;
  select: SelectField;
  number: NumberField;
}

export interface FieldCoords {
  row: number;
  column: number;
}

interface SetCheckboxFieldParams extends FieldCoords {
  newValue: NonNullable<CheckboxField['value']>;
}
export type SetCheckboxField = (params: SetCheckboxFieldParams) => void;

interface SetTextFieldParams extends FieldCoords {
  newValue: NonNullable<TextField['value']>;
}
export type SetTextField = (params: SetTextFieldParams) => void;

interface SetSelectFieldParams extends FieldCoords {
  newValue: NonNullable<SelectField['value']>;
}
export type SetSelectField = (params: SetSelectFieldParams) => void;

interface SetNumberFieldParams extends FieldCoords {
  newValue: NonNullable<NumberField['value']>;
}
export type SetNumberField = (params: SetNumberFieldParams) => void;

interface AddFieldParams extends FieldCoords {
  newField: AnyField;
  defaultValue?: AnyField['value'];
  addNewRow: false;
}
interface AddFieldToNewRowParams {
  newField: AnyField;
  defaultValue?: AnyField['value'];
  row: number;
  addNewRow: true;
}
export type AddField = (
  params: AddFieldParams | AddFieldToNewRowParams,
) => Promise<void>;
/** bound to avoid passing data */
export type AddFieldBound = ({
  newField,
  defaultValue,
}: {
  newField: AnyField;
  defaultValue: AnyField['value'];
}) => Promise<void>;

/** All data related to a generator component to render the component */
export interface GeneratorComponentProps extends FieldCoords {
  fieldName: string;
  value: NonNullable<AnyField['value']>; // ensure non-nullable to avoid uncontrolled inputs
}
export interface GeneratorCheckboxProps extends GeneratorComponentProps {
  value: boolean;
  setField: SetCheckboxField;
}
export interface GeneratorTextProps extends GeneratorComponentProps {
  value: NonNullable<TextField['value']>;
  setField: SetTextField;
}
export interface GeneratorSelectProps extends GeneratorComponentProps {
  options: SelectField['options'];
  value: number;
  setField: SetSelectField;
}
export interface GeneratorNumberProps extends GeneratorComponentProps {
  value: NonNullable<NumberField['value']>;
  setField: SetNumberField;
}
