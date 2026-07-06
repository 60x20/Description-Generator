import {
  emptyOption,
  TitleWithText,
  type FieldMatrix,
} from '@/app/dashboard/generate/_components/GeneratorComponents';
import { FlattenedTitles } from '@/app/dashboard/generate/_sections/TitlePreview';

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
export const mockFlattenedTitles: FlattenedTitles = {
  high: [{ text: 'LOS ANGELES', order: 'left', priority: 'high' }],
  mid: [{ text: '100', order: 'left', priority: 'mid' }],
  low: [{ text: 'BALCONY' }, { text: 'ELECTRIC HEATING' }],
};
export const mockSelectedTitles: TitleWithText[] = [
  { text: 'LOS ANGELES', order: 'left', priority: 'high' },
  { text: '100', order: 'left', priority: 'mid' },
  { text: 'BALCONY' },
  // { text: 'ELECTRIC HEATING' }, // should be filtered out with a low limit
];
export const mockOrderedSelectedTitles: string[] = [
  'LOS ANGELES',
  '100',
  'BALCONY',
];
export const mockSelectedTitlesLength =
  mockOrderedSelectedTitles.join(' ').length;

export const mockGeneratedDescription =
  'Los Angeles 100\nIt has a balcony.\nIt has electric heating.';
