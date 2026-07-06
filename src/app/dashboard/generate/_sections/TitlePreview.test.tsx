import { describe, expect, it } from 'vitest';
import { testExports } from './TitlePreview';
import {
  mockFieldMatrix,
  mockFlattenedTitles,
  mockGeneratedTitle,
  mockOrderedSelectedTitles,
  mockSelectedTitles,
} from '@tests/mockFieldMatrix';

const {
  generateTitle,
  flattenIntoTitles,
  selectTitlesUntilLimit,
  orderSelectedTitles,
} = testExports!;

describe('generateTitle()', () => {
  it('should generate title correctly', () => {
    expect(generateTitle(mockFieldMatrix)).toBe(mockGeneratedTitle);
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
