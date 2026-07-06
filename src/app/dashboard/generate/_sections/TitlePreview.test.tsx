import { describe, expect, it } from 'vitest';
import { testExports } from './TitlePreview';
import {
  mockFieldMatrix,
  mockFlattenedTitles,
  mockGeneratedTitle,
  mockSelectedTitles,
} from '@tests/mockFieldMatrix';

const {
  generateTitle,
  flattenIntoTitles,
  selectTitlesUntilLimit,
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
