export type FieldMatrix = AnyField[][];

export const prioritiesHighToLow = ['high', 'mid', 'low'] as const;
export type Priorities = (typeof prioritiesHighToLow)[number];

export interface Title {
  text: string;
  /** whether to place */
  priority?: Priorities;
  /** where to place
   * @TODO add 'leftmost' | 'rightmost'
   * */
  order?: 'left' | 'mid' | 'right';
}

/** All data related to a form field to generate text and render a generator component */
interface Field {
  fieldName: string;
}

interface CheckboxField extends Field {
  type: 'checkbox';
  /** @TODO maybe always require to avoid undefined handling */
  value?: boolean;
  description: string;
  title?: Title;
  defaultValue?: boolean;
}

interface EmptyOption {
  optionName: null;
}
export const emptyOption: EmptyOption = {
  optionName: null,
} as const;
interface ValidOption {
  optionName: string;
  description: string;
  title?: Title;
}
interface SelectField extends Field {
  type: 'select';
  /** selected option index */
  value?: number;
  defaultValue?: string;
  options: [EmptyOption, ...ValidOption[]];
}

type AnyField = CheckboxField | SelectField;

interface FieldCoords {
  row: number;
  column: number;
}

interface SetCheckboxFieldParams extends FieldCoords {
  newValue: NonNullable<CheckboxField['value']>;
}
export type SetCheckboxField = (params: SetCheckboxFieldParams) => void;

interface SetSelectFieldParams extends FieldCoords {
  newValue: NonNullable<SelectField['value']>;
}
export type SetSelectField = (params: SetSelectFieldParams) => void;

/** All data related to a generator component to render the component */
export interface GeneratorComponentProps extends FieldCoords {
  fieldName: string;
  value: NonNullable<AnyField['value']>; // ensure non-nullable to avoid uncontrolled inputs
}
export interface GeneratorCheckboxProps extends GeneratorComponentProps {
  value: boolean;
  setField: SetCheckboxField;
}
export interface GeneratorSelectProps extends GeneratorComponentProps {
  options: SelectField['options'];
  value: number;
  setField: SetSelectField;
}
