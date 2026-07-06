// @vitest-environment jsdom

import { describe, expect, it } from 'vitest';
import { generateDescription } from './DescriptionPreview';
import {
  mockFieldMatrix,
  mockGeneratedDescription,
} from '@tests/mockFieldMatrix';
import { render } from '@testing-library/react';

describe('generateDescription()', () => {
  it('should generate description correctly', () => {
    const generatedJSX = generateDescription(mockFieldMatrix);
    const { container } = render(generatedJSX);
    expect(container.textContent).toBe(
      mockGeneratedDescription.replaceAll('\n', ''),
    );
  });
});
