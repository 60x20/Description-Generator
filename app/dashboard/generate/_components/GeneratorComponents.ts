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
  description: string;
  title?: Title;
}
interface CheckboxField extends Field {
  type: 'checkbox';
  value?: boolean;
  defaultValue?: boolean;
}
type AnyField = CheckboxField;

export type SetField = (params: {
  row: number;
  column: number;
  newValue: GeneratorComponentProps['value'];
}) => void;
interface FieldCoords {
  row: number;
  column: number;
}

/** All data related to a generator component to render the component */
export interface GeneratorComponentProps extends FieldCoords {
  fieldName: string;
  value: NonNullable<AnyField['value']>; // ensure non-nullable to avoid uncontrolled inputs
  setField: SetField;
}
export interface GeneratorCheckboxProps extends GeneratorComponentProps {
  value: boolean;
}
}
