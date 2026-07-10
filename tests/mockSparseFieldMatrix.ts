import type { FieldMatrix } from '@/app/dashboard/generate/_components/GeneratorComponents';

export const mockSparseFieldMatrix: FieldMatrix = [
  [
    undefined,
    {
      fieldName: 'Area',
      title: { addToTitle: true, order: 'left', priority: 'mid' },
      type: 'number',
      value: 100,
    },
  ],
  [undefined],
  undefined,
  [
    {
      fieldName: 'Vacant',
      title: { text: 'VACANT' },
      description: "It's vacant.",
      type: 'checkbox',
      value: true,
    },
  ],
  [undefined],
];

export const mockSparseGeneratedTitle = '100 VACANT';
export const mockSparseGeneratedDescription = "100\n\nIt's vacant.\n";
