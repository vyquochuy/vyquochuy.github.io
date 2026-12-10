import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { estimateReadingTime } from '../src/utils/reading-time.ts';

describe('estimateReadingTime', () => {
  it('returns minimum 1 min read for empty or short content', () => {
    assert.deepEqual(estimateReadingTime(''), {
      words: 0,
      minutes: 1,
      label: '1 min read',
    });
    assert.deepEqual(estimateReadingTime('Short note with six words.'), {
      words: 5,
      minutes: 1,
      label: '1 min read',
    });
  });

  it('strips frontmatter and MDX imports before counting words', () => {
    const sample = `---
title: Test
---
import Callout from './Callout.astro';

${Array.from({ length: 440 }, (_, i) => `word${i}`).join(' ')}
`;
    const result = estimateReadingTime(sample, 220);
    assert.equal(result.words, 440);
    assert.equal(result.minutes, 2);
    assert.equal(result.label, '2 min read');
  });
});
