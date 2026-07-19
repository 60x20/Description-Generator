import type { SchemaMap } from '@/app/dashboard/generate/_components/FieldForm';

export const mockSelectFieldData: SchemaMap['select'] = {
  fieldName: 'Heating System',
  defaultValue: 1,
  options: [
    {
      optionName: 'Electric',
      description: 'It has electric heating.',
      titleText: 'ELECTRIC HEATING',
      titlePriority: 'high',
      titleOrder: 'mid',
    },
    {
      optionName: 'Coal',
      description: 'It uses coal for heating.',
      titleText: 'COAL HEATING',
      titlePriority: 'low',
      titleOrder: 'mid',
    },
  ],
};
