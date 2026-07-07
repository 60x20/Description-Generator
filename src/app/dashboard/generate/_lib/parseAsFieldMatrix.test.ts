import { describe, expect, it } from 'vitest';
import parseAsFieldMatrix from './parseAsFieldMatrix';
import {
  mockDbFieldsWithOptions,
  mockFieldMatrix,
} from '@tests/mockFieldMatrix';

describe('parseAsFieldMatrix()', () => {
  it('should parse DB fields as UI field matrix', () => {
    expect(
      parseAsFieldMatrix({ dbFieldsWithOptions: mockDbFieldsWithOptions }),
    ).toEqual(mockFieldMatrix);
  });
});
