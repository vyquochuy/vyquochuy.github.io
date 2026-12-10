export interface NowData {
  lastUpdated: string;
  building: string[];
  learning: string[];
  exploring: string[];
  readingNote: string;
  goals: string[];
}

export const NOW_DATA: NowData = {
  lastUpdated: '2026-12-10',
  building: [
    'Job Hunter — improving job discovery, crawling, and matching workflows.',
    'Personal portfolio and technical knowledge hub.',
  ],
  learning: [
    'Backend engineering fundamentals and system design.',
    'LLM application development, RAG, AI agents, and tool integration.',
    'Application security and secure software development.',
    'Cloud infrastructure and deployment.',
  ],
  exploring: [
    'AI agent frameworks and orchestration.',
    'Cloudflare ecosystem and serverless architectures.',
    'Practical ways to evaluate and observe AI applications.',
  ],
  readingNote: 'No confirmed reading list added yet.',
  goals: [
    'Build a strong foundation as a software engineer.',
    'Develop practical AI engineering skills.',
    'Publish useful technical articles and lessons learned.',
    'Build projects with clear documentation and demonstrable results.',
  ],
};
