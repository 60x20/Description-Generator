import { describe, expect, it } from 'vitest';
import { generateTitle } from './TitlePreview';
import { mockFieldMatrix, mockGeneratedTitle } from '@tests/mockFieldMatrix';

describe('generateTitle()', () => {
  it('should generate title correctly', () => {
    expect(generateTitle(mockFieldMatrix)).toBe(mockGeneratedTitle);
  });
});
