type FieldRow = (UiField | undefined)[];
/** matrix for placement of UI Fields; empty indexes might exist due to removal */
export type FieldMatrix = (FieldRow | undefined)[];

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

interface FieldBase {
  fieldName: string;
  type: keyof FieldMap;
  value: FieldMap[keyof FieldMap]['value'];
  defaultValue?: FieldMap[keyof FieldMap]['defaultValue'];
}

interface CheckboxField extends FieldBase {
  type: 'checkbox';
  value: boolean;
  defaultValue?: CheckboxField['value'];
  description: string;
  title?: TitleWithText;
}

interface TextField extends FieldBase {
  type: 'text';
  /** `''` string for no-input */
  value: string;
  defaultValue?: TextField['value'];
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
  value: number;
  defaultValue?: SelectField['value'];
  options: [EmptyOption, ValidOption, ...ValidOption[]];
}

interface NumberField extends FieldBase {
  type: 'number';
  /** `''` string for no-input */
  value: number | '';
  defaultValue?: NumberField['value'];
  title?: FreeformTitle;
}

export const fieldTypes = [
  'checkbox',
  'text',
  'number',
  'select',
] as const satisfies (keyof FieldMap)[];
/** All data related to a form field to generate text and render a generator component */
export type UiField = FieldMap[keyof FieldMap];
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

interface SetFieldParams<T extends keyof FieldMap> extends FieldCoords {
  newValue: FieldMap[T]['value'];
}
export type SetField<T extends keyof FieldMap> = (
  params: SetFieldParams<T>,
) => void;

interface AddFieldParams extends FieldCoords {
  newField: UiField;
  defaultValue?: UiField['value'];
  addNewRow: false;
}
interface AddFieldToNewRowParams {
  newField: UiField;
  defaultValue?: UiField['value'];
  row: number;
  addNewRow: true;
}
export type AddField = (
  params: AddFieldParams | AddFieldToNewRowParams,
) => Promise<void>;
/** bound to avoid passing data
 * @TODO convert to generic taking field type to ensure inputs are compatible
 */
export type AddFieldBound = ({
  newField,
  defaultValue,
}: {
  newField: UiField;
  defaultValue?: UiField['value'];
}) => Promise<void>;

export type RemoveField = (params: FieldCoords) => Promise<void>;
export type RemoveFieldBound = () => Promise<void>;

interface EditFieldParams<T extends keyof FieldMap> extends FieldCoords {
  newField: FieldMap[T];
  defaultValue?: FieldMap[T]['value'];
}
export type EditField<T extends keyof FieldMap> = (
  params: EditFieldParams<T>,
) => Promise<void>;
export type EditFieldBound<T extends keyof FieldMap> = (
  params: Pick<EditFieldParams<T>, 'newField' | 'defaultValue'>,
) => Promise<void>;

/** All data related to a generator component to render the component */
export interface GeneratorComponentProps extends FieldCoords {
  fieldName: string;
  value: UiField['value'];
  removeField: RemoveField;
}
export interface GeneratorCheckboxProps extends GeneratorComponentProps {
  value: boolean;
  field: FieldMap['checkbox'];
  setField: SetField<'checkbox'>;
  editField: EditField<'checkbox'>;
}
export interface GeneratorTextProps extends GeneratorComponentProps {
  value: TextField['value'];
  field: FieldMap['text'];
  setField: SetField<'text'>;
  editField: EditField<'text'>;
}
export interface GeneratorSelectProps extends GeneratorComponentProps {
  options: SelectField['options'];
  value: number;
  field: FieldMap['select'];
  setField: SetField<'select'>;
  editField: EditField<'select'>;
}
export interface GeneratorNumberProps extends GeneratorComponentProps {
  value: NumberField['value'];
  field: FieldMap['number'];
  setField: SetField<'number'>;
  editField: EditField<'number'>;
}
