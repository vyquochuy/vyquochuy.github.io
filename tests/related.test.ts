import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getRelatedArticles, type RelatedCandidate } from '../src/utils/related.ts';

function makeArticle(
  id: string,
  overrides: Partial<RelatedCandidate['data']> = {}
): RelatedCandidate {
  return {
    id,
    data: {
      title: id,
      description: `Description for ${id}`,
      date: new Date('2026-10-01'),
      category: 'Engineering Notes',
      tags: ['backend'],
      draft: false,
      ...overrides,
    },
  };
}

describe('getRelatedArticles', () => {
  it('excludes self and drafts and ranks deterministically by overlap', () => {
    const current = makeArticle('current', {
      category: 'Engineering Notes',
      tags: ['api', 'postgres'],
      relatedProjects: ['job-hunter'],
    });

    const draftMatch = makeArticle('draft-match', {
      tags: ['api', 'postgres'],
      draft: true,
    });
    const highOverlap = makeArticle('high-overlap', {
      category: 'Engineering Notes',
      tags: ['api', 'postgres'],
    });
    const mediumOverlap = makeArticle('medium-overlap', {
      category: 'AI & Experiments',
      tags: ['api'],
      relatedProjects: ['job-hunter'],
    });
    const unrelated = makeArticle('unrelated', {
      category: 'Security Journal',
      tags: ['tls'],
    });

    const result = getRelatedArticles(current, [
      current,
      draftMatch,
      unrelated,
      mediumOverlap,
      highOverlap,
    ]);

    assert.deepEqual(
      result.map((r) => r.id),
      ['high-overlap', 'medium-overlap']
    );
  });

  it('respects the result limit and breaks ties by date then id', () => {
    const current = makeArticle('current', { tags: ['http'] });
    const older = makeArticle('alpha', {
      date: new Date('2026-01-01'),
      tags: ['http'],
    });
    const newerB = makeArticle('bravo', {
      date: new Date('2026-05-01'),
      tags: ['http'],
    });
    const newerA = makeArticle('able', {
      date: new Date('2026-05-01'),
      tags: ['http'],
    });

    const result = getRelatedArticles(current, [older, newerB, newerA], 2);
    assert.deepEqual(
      result.map((r) => r.id),
      ['able', 'bravo']
    );
  });
});
