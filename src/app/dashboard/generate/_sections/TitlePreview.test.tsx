import { describe, expect, it } from 'vitest';
import { testExports } from './TitlePreview';
import {
  mockFieldMatrix,
  mockFlattenedTitles,
  mockGeneratedTitle,
} from '@tests/mockFieldMatrix';

const {
  generateTitle,
  flattenIntoTitles,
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
