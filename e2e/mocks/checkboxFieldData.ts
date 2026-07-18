import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';

export const mockCheckboxFieldData: SchemaMap['checkbox'] = {
  fieldName: 'For Sale',
  description: "It's for sale.",
  defaultValue: true, // make sure checked since it's tested
  titleText: 'For Sale', // make sure title exists since it's tested
  titlePriority: 'high',
  titleOrder: 'left',
};
export const mockUpdatedCheckboxFieldData: SchemaMap['checkbox'] = {
  fieldName: 'Vacant',
  description: "It's Vacant.",
  defaultValue: true,
  titleText: 'Vacant',
  titlePriority: 'mid',
  titleOrder: 'right',
};
