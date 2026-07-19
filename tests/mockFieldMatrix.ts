import {
  emptyOption,
  type TitleWithText,
  type FieldMatrix,
} from '@/app/dashboard/generate/_components/GeneratorComponents';
import type { FlattenedTitles } from '@/app/dashboard/generate/_sections/TitlePreview';
import type { DbFieldsWithOptions } from '@/lib/queries/getDbFields';

export const mockDbFieldsWithOptions: DbFieldsWithOptions = {
  fields: [
    {
      field_name: 'Location',
      add_to_title: true,
      title_order: 'left',
      title_priority: 'high',
      field_type: 'text',
      row_index: 0,
      column_index: 0,
      id: 0,
      user_id: '100',
      default_value: 'Los Angeles',
      description: null,
      title: null,
    },
    {
      field_name: 'Area',
      add_to_title: true,
      title_order: 'left',
      title_priority: 'mid',
      field_type: 'number',
      row_index: 0,
      column_index: 1,
      id: 1,
      user_id: '100',
      default_value: 100,
      description: null,
      title: null,
    },
    {
      field_name: 'Has Balcony',
      add_to_title: null,
      title: 'BALCONY',
      title_order: null,
      title_priority: null,
      field_type: 'checkbox',
      row_index: 1,
      column_index: 0,
      id: 2,
      user_id: '100',
      default_value: true,
      description: 'It has a balcony.',
    },
    {
      field_name: 'Has Refrigerator',
      add_to_title: null,
      title: 'REFRIGERATOR',
      title_order: null,
      title_priority: null,
      field_type: 'checkbox',
      row_index: 1,
      column_index: 1,
      id: 3,
      user_id: '100',
      default_value: null,
      description: 'It has a refrigerator.',
    },
    {
      field_name: 'Vacant',
      add_to_title: null,
      title: null,
      title_order: null,
      title_priority: null,
      field_type: 'checkbox',
      row_index: 2,
      column_index: 0,
      id: 4,
      user_id: '100',
      default_value: null,
      description: "It's vacant.",
    },
    {
      field_name: 'Heating System',
      add_to_title: null,
      title: null,
      title_order: null,
      title_priority: null,
      field_type: 'select',
      row_index: 2,
      column_index: 1,
      id: 4,
      user_id: '100',
      default_value: 1,
      description: null,
    },
  ],
  selectOptions: {
    4: [
      {
        id: 0,
        description: 'It has electric heating.',
        title: 'ELECTRIC HEATING',
        title_priority: null,
        title_order: null,
        select_id: 4,
        option_name: 'Electric',
      },
      {
        id: 1,
        description: 'It uses coal for heating.',
        title: 'COAL HEATING',
        title_priority: null,
        title_order: null,
        select_id: 4,
        option_name: 'Coal',
      },
    ],
  },
};

export const mockFieldMatrix: FieldMatrix = [
  [
    {
      fieldName: 'Location',
      title: { addToTitle: true, order: 'left', priority: 'high' },
      type: 'text',
      value: 'Los Angeles',
      defaultValue: 'Los Angeles',
    },
    {
      fieldName: 'Area',
      title: { addToTitle: true, order: 'left', priority: 'mid' },
      type: 'number',
      value: 100,
      defaultValue: 100,
    },
  ],
  [
    {
      fieldName: 'Has Balcony',
      description: 'It has a balcony.',
      title: { text: 'BALCONY' },
      type: 'checkbox',
      value: true,
      defaultValue: true,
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
      defaultValue: 1,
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
