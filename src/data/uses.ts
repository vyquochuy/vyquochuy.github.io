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
];
