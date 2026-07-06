import {
  emptyOption,
  type FieldMatrix,
} from '@/app/dashboard/generate/_components/GeneratorComponents';

export const mockFieldMatrix: FieldMatrix = [
  [
    {
      fieldName: 'Location',
      title: { addToTitle: true, order: 'left', priority: 'high' },
      type: 'text',
      value: 'Los Angeles',
    },
    {
      fieldName: 'Area',
      title: { addToTitle: true, order: 'left', priority: 'mid' },
      type: 'number',
      value: 100,
    },
  ],
  [
    {
      fieldName: 'Has Balcony',
      description: 'It has a balcony.',
      title: { text: 'BALCONY' },
      type: 'checkbox',
      value: true,
    },
    {
      fieldName: 'Has Refrigerator',
      description: 'It has a refrigerator.',
      title: { text: 'REFRIGERATOR' },
      type: 'checkbox',
      value: false,
    },
  ],
  [
    {
      fieldName: 'Vacant',
      description: "It's vacant.",
      type: 'checkbox',
      value: false,
    },
    {
      fieldName: 'Heating System',
      type: 'select',
      value: 1,
      options: [
        emptyOption,
        {
          optionName: 'Electric',
          description: 'It has electric heating.',
          title: { text: 'ELECTRIC HEATING' },
        },
        {
          optionName: 'Coal',
          description: 'It uses coal for heating.',
          title: { text: 'COAL HEATING' },
        },
      ],
    },
  ],
];

export const mockGeneratedTitle = 'LOS ANGELES 100 BALCONY ELECTRIC HEATING';
export const mockGeneratedDescription =
  'Los Angeles 100\nIt has a balcony.\nIt has electric heating.';
