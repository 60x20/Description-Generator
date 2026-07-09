// @vitest-environment jsdom

import { describe, expect, it } from 'vitest';
import { generateDescription } from './DescriptionPreview';
import {
  mockFieldMatrix,
  mockGeneratedDescription,
} from '@tests/mockFieldMatrix';
import { render } from '@testing-library/react';
import {
  mockSparseFieldMatrix,
  mockSparseGeneratedDescription,
} from '@tests/mockSparseFieldMatrix';

describe('generateDescription()', () => {
  it('should generate description correctly', () => {
    const generatedJSX = generateDescription(mockFieldMatrix);
    const { container } = render(generatedJSX);
    expect(container.textContent).toBe(
      mockGeneratedDescription.replaceAll('\n', ''),
    );
  });
  it('should handle sparse input correctly', () => {
    const generatedJSX = generateDescription(mockSparseFieldMatrix);
    const { container } = render(generatedJSX);
    expect(container.textContent).toBe(
      mockSparseGeneratedDescription.replaceAll('\n', ''),
    );
  });
});
