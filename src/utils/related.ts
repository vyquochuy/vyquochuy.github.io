export interface RelatedCandidate {
  id: string;
  data: {
    title: string;
    description: string;
    date: Date;
    category: string;
    tags: string[];
    draft?: boolean;
    relatedProjects?: string[];
  };
}

export function getRelatedArticles<T extends RelatedCandidate>(
  current: T,
  candidates: readonly T[],
  limit = 3
): T[] {
  const currentTags = new Set(current.data.tags.map((t) => t.toLowerCase()));
  const currentProjects = new Set(
    (current.data.relatedProjects ?? []).map((p) => p.toLowerCase())
  );

  const scored = candidates
    .filter((item) => item.id !== current.id && !item.data.draft)
    .map((item) => {
      let score = 0;

      for (const tag of item.data.tags) {
        if (currentTags.has(tag.toLowerCase())) {
          score += 3;
        }
      }

      if (item.data.category === current.data.category) {
        score += 2;
      }

      for (const project of item.data.relatedProjects ?? []) {
        if (currentProjects.has(project.toLowerCase())) {
          score += 2;
        }
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0);

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const dateDiff = b.item.data.date.getTime() - a.item.data.date.getTime();
    if (dateDiff !== 0) return dateDiff;
    return a.item.id.localeCompare(b.item.id);
  });

  return scored.slice(0, limit).map((entry) => entry.item);
}
