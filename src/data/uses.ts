export interface UsesItem {
  name: string;
  note?: string;
}

export interface UsesCategory {
  title: string;
  description?: string;
  items: UsesItem[];
}

export const USES_CATEGORIES: UsesCategory[] = [
  {
    title: 'Languages',
    items: [
      { name: 'Python' },
      { name: 'TypeScript' },
      { name: 'SQL' },
      { name: 'JavaScript' },
    ],
  },
  {
    title: 'Frameworks',
    items: [
      { name: 'FastAPI' },
      { name: 'React' },
      { name: 'Vite' },
      { name: 'Hono' },
    ],
  },
  {
    title: 'Infrastructure',
    items: [
      { name: 'Cloudflare' },
      { name: 'Supabase' },
      { name: 'Vercel' },
      { name: 'Docker' },
      { name: 'PostgreSQL' },
      { name: 'Redis' },
      { name: 'Upstash' },
    ],
  },
  {
    title: 'Productivity Tools',
    items: [{ name: 'Git' }, { name: 'GitHub' }],
  },
  {
    title: 'Editors & AI Tools',
    description:
      'TODO(owner): Verify exact daily editor and AI assistant setup before final publication.',
    items: [
      { name: 'VS Code', note: 'Pending final setup verification' },
      { name: 'OpenAI Codex', note: 'Pending usage verification' },
      { name: 'OpenCode', note: 'Pending usage verification' },
      { name: 'Gemini / Antigravity', note: 'Pending usage verification' },
    ],
  },
];
