import {
  emptyOption,
  type FieldCoords,
  type UiField,
} from '@/app/dashboard/generate/_components/GeneratorComponents';

export const realEstateFieldsPreset: ({
  uiFieldData: UiField;
} & FieldCoords)[] = [
  {
    row: 0,
    column: 0,
    uiFieldData: {
      fieldName: 'Property Type',
      type: 'select',
      defaultValue: 1,
      value: 1,
      options: [
        emptyOption,
        {
          optionName: 'Apartment',
          description: 'A residential apartment.',
          title: { text: 'APARTMENT', priority: 'high', order: 'mid' },
        },
        {
          optionName: 'House',
          description: 'A residential house.',
          title: { text: 'HOUSE', priority: 'high', order: 'mid' },
        },
        {
          optionName: 'Office',
          description: 'An office.',
          title: { text: 'OFFICE', priority: 'high', order: 'mid' },
        },
      ],
    },
  },
  {
    row: 0,
    column: 1,
    uiFieldData: {
      fieldName: 'Listing Type',
      type: 'select',
      defaultValue: 1,
      value: 1,
      options: [
        emptyOption,
        {
          optionName: 'For Sale',
          description: "It's available for purchase.",
          title: {
            text: 'FOR SALE',
            priority: 'high',
            order: 'left',
          },
        },
        {
          optionName: 'For Rent',
          description: "It's available for lease.",
          title: { text: 'FOR RENT', priority: 'high', order: 'left' },
        },
      ],
    },
  },
  {
    row: 1,
    column: 0,
    uiFieldData: {
      fieldName: "It's in",
      type: 'checkbox',
      defaultValue: true,
      value: true,
      description: "It's in",
    },
  },
  {
    row: 1,
    column: 1,
    uiFieldData: {
      fieldName: 'Location',
      type: 'text',
      defaultValue: 'Los Angeles',
      value: 'Los Angeles',
      title: {
        addToTitle: true,
        priority: 'high',
        order: 'mid',
      },
    },
  },
  {
    row: 1,
    column: 2,
    uiFieldData: {
      fieldName: 'It has an area of',
      type: 'checkbox',
      defaultValue: true,
      value: true,
      description: 'and it has an area of',
    },
  },
  {
    row: 1,
    column: 3,
    uiFieldData: {
      fieldName: 'Area',
      type: 'number',
      defaultValue: 100,
      value: 100,
    },
  },
  {
    row: 1,
    column: 4,
    uiFieldData: {
      fieldName: 'Area Type',
      type: 'select',
      defaultValue: 1,
      value: 1,
      options: [
        emptyOption,
        {
          optionName: 'm2',
          description: 'square meters.',
        },
        {
          optionName: 'sqft',
          description: 'square foot.',
        },
      ],
    },
  },
  {
    row: 2,
    column: 0,
    uiFieldData: {
      fieldName: 'Rooms',
      type: 'text',
      defaultValue: 'It has',
      value: 'It has',
    },
  },
  {
    row: 2,
    column: 1,
    uiFieldData: {
      fieldName: 'Bedrooms',
      type: 'number',
      defaultValue: 3,
      value: 3,
    },
  },
  {
    row: 2,
    column: 2,
    uiFieldData: {
      fieldName: 'bedrooms and',
      type: 'checkbox',
      defaultValue: true,
      value: true,
      description: 'bedrooms and',
    },
  },
  {
    row: 2,
    column: 3,
    uiFieldData: {
      fieldName: 'Bathrooms',
      type: 'number',
      defaultValue: 1,
      value: 1,
    },
  },
  {
    row: 2,
    column: 4,
    uiFieldData: {
      fieldName: 'bathroom',
      type: 'checkbox',
      defaultValue: true,
      value: true,
      description: 'bathroom.',
    },
  },
  {
    row: 3,
    column: 0,
    uiFieldData: {
      fieldName: 'Is Renovated',
      type: 'checkbox',
      defaultValue: true,
      value: true,
      description: 'The property is renovated.',
      title: {
        text: 'NEWLY RENOVATED',
        priority: 'high',
        order: 'right',
      },
    },
  },
  {
    row: 3,
    column: 1,
    uiFieldData: {
      fieldName: 'View',
      type: 'select',
      value: 0,
      options: [
        emptyOption,
        {
          optionName: 'Good View',
          description: 'It has a good view.',
        },
        {
          optionName: 'Amazing View',
          description: 'It has an amazing view.',
        },
      ],
    },
  },
  {
    row: 3,
    column: 2,
    uiFieldData: {
      fieldName: 'Furnishing',
      type: 'select',
      value: 0,
      options: [
        emptyOption,
        {
          optionName: 'Fully Furnished',
          description: "It's fully furnished.",
        },
        {
          optionName: 'Unfurnished',
          description: "It's unfurnished.",
        },
      ],
    },
  },
  {
    row: 4,
    column: 0,
    uiFieldData: {
      fieldName: 'Has Private Parking',
      type: 'checkbox',
      defaultValue: false,
      value: false,
      description: 'It has a private parking lot.',
      title: {
        text: 'PRIVATE PARKING',
        priority: 'mid',
        order: 'right',
      },
    },
  },
];
