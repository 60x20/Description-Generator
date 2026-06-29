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
