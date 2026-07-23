import { describe, expect, it } from 'vitest';
import { testExports } from './TitlePreview';
import {
  mockFieldMatrix,
  mockFlattenedTitles,
  mockGeneratedTitle,
  mockOrderedSelectedTitles,
  mockSelectedTitles,
  mockSelectedTitlesLength,
} from '@tests/mockFieldMatrix';
import {
  mockSparseFieldMatrix,
  mockSparseGeneratedTitle,
} from '@tests/mockSparseFieldMatrix';

const {
  generateTitle,
  flattenIntoTitles,
  selectTitlesUntilLimit,
  orderSelectedTitles,
  getMiddleIndex,
  calculateTextLengthFromTitles,
} = testExports!;

const mockMaxTitleSize = 100;

describe('generateTitle()', () => {
  it('should generate title correctly', () => {
    expect(generateTitle(mockFieldMatrix, mockMaxTitleSize)).toBe(
      mockGeneratedTitle,
    );
  });
  it('should handle sparse input correctly', () => {
    expect(generateTitle(mockSparseFieldMatrix, mockMaxTitleSize)).toBe(
      mockSparseGeneratedTitle,
    );
  });
});
describe('flattenIntoTitles()', () => {
  it('should flatten field matrix correctly', () => {
    expect(flattenIntoTitles(mockFieldMatrix)).toEqual(mockFlattenedTitles);
  });
});
describe('selectTitlesUntilLimit()', () => {
  it('should limit the titles using the size limit', () => {
    expect(selectTitlesUntilLimit(mockFlattenedTitles, 25)).toEqual(
      mockSelectedTitles,
    );
  });
});
describe('orderSelectedTitles()', () => {
  it('should order selected titles correctly', () => {
    expect(orderSelectedTitles(mockSelectedTitles)).toEqual(
      mockOrderedSelectedTitles,
    );
  });
});
describe('getMiddleIndex()', () => {
  it.for([
    // 0,1,2,3,4,5,6,7,8,9
    { arr: Array.from({ length: 10 }), middleIndex: 5, desc: 'even' },
    { arr: Array.from({ length: 9 }), middleIndex: 4, desc: 'odd' },
    { arr: Array.from({ length: 4 }), middleIndex: 2, desc: 'small even' },
    { arr: Array.from({ length: 3 }), middleIndex: 1, desc: 'small odd' },
    { arr: Array.from({ length: 2 }), middleIndex: 1, desc: '2' },
    { arr: Array.from({ length: 1 }), middleIndex: 0, desc: '1' },
    { arr: Array.from({ length: 0 }), middleIndex: 0, desc: '0' },
  ])('should return the middle index for $desc', ({ arr, middleIndex }) => {
    expect(getMiddleIndex(arr)).toBe(middleIndex);
  });
});
describe('calculateTextLengthFromTitles()', () => {
  it('should calculate concatenated title text length correctly', () => {
    expect(calculateTextLengthFromTitles(mockSelectedTitles)).toBe(
      mockSelectedTitlesLength,
    );
  });
});
