export interface ReadingTimeResult {
  words: number;
  minutes: number;
  label: string;
}

export function estimateReadingTime(
  content: string,
  wordsPerMinute = 220
): ReadingTimeResult {
  if (!content || !content.trim()) {
    return { words: 0, minutes: 1, label: '1 min read' };
  }

  const cleaned = content
    // Strip YAML frontmatter if present
    .replace(/^---[\s\S]*?---\s*/m, '')
    // Strip MDX import/export lines
    .replace(/^\s*(import|export)\s+.*$/gm, '')
    // Strip fenced code markers while keeping code tokens countable
    .replace(/```[^\n]*\n?/g, ' ')
    // Strip inline markdown punctuation/links while keeping words
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`~>|[\]()]/g, ' ');

  const words = cleaned
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0).length;

  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return {
    words,
    minutes,
    label: `${minutes} min read`,
  };
}
