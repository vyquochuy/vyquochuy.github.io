export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
  external?: boolean;
}

export interface SkillGroup {
  label: string;
  note?: string;
  items: string[];
}

export interface ServiceOffering {
  title: string;
  summary: string;
  deliverables: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization?: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    title: 'Backend APIs & Data Systems',
    summary:
      'Production-ready Python (FastAPI) and TypeScript APIs backed by PostgreSQL, Redis, and clean relational schemas built for scale.',
    deliverables: [
      'Typed REST APIs & async data pipelines',
      'PostgreSQL indexing, caching & query optimization',
      'Dockerized services & reproducible deployments',
    ],
  },
  {
    title: 'Applied AI & Agent Workflows',
    summary:
      'Structured LLM applications, RAG pipelines with pgvector, and evaluated tool-calling workflows with deterministic fallbacks.',
    deliverables: [
      'Structured outputs & schema-validated tool calling',
      'Hybrid vector + relational search (pgvector)',
      'Evaluation harnesses & guardrail fallbacks',
    ],
  },
  {
    title: 'Application Security & Edge Architecture',
    summary:
      'Security-first client/server design, zero-knowledge encryption flows, and low-latency serverless systems on Cloudflare Workers.',
    deliverables: [
      'Threat modeling & trust-boundary reviews',
      'Client-side encryption & blind-sync architectures',
      'Cloudflare Workers, D1, KV & Durable Objects',
    ],
  },
];

// TODO: OWNER_INPUT — add real, verified testimonials from collaborators, mentors, or clients.
export const TESTIMONIALS: Testimonial[] = [];

export const SITE = {
  name: 'Vy Quoc Huy',
  availabilityBadge:
    'Ho Chi Minh City (UTC+7) · Open to Full-time Backend/AI Roles & Select Freelance Projects',
  headline: 'Backend & AI Systems Engineer · Security-First Architecture',
  bio: 'I design reliable Python/TypeScript backend systems, evaluated AI agent workflows, and zero-knowledge security applications — from 1M+ record data APIs to edge-encrypted platforms.',
  location: 'Ho Chi Minh City, Vietnam (UTC+7)',
  // TODO: OWNER_INPUT — set contactFormEndpoint (e.g., Formspree / Cloudflare Worker endpoint) to enable live form submissions.
  contactFormEndpoint: undefined as string | undefined,
  // TODO: OWNER_INPUT — set calendlyUrl (e.g., 'https://calendly.com/...') to display the "Book a 20-min Intro Call" CTA.
  calendlyUrl: undefined as string | undefined,
  defaultSiteUrl: 'https://vyquochuy-portfolio.pages.dev',
  defaultDescription:
    'Portfolio and engineering case studies of Vy Quoc Huy — Backend & AI Systems Engineer building reliable Python/TypeScript backends, evaluated AI agent workflows, and zero-knowledge security applications.',
  // TODO: OWNER_INPUT — set cvUrl to '/cv.pdf' (and cv.available to true) once public/cv.pdf is uploaded.
  cvUrl: undefined as string | undefined,
  cv: {
    available: false,
    reservedPath: '/cv.pdf',
    statusNote: 'CV PDF is not uploaded yet (TODO: OWNER_INPUT — upload to public/cv.pdf).',
  },
  portrait: {
    src: '/placeholders/portrait-placeholder.svg',
    alt: 'Neutral portrait placeholder for Vy Quoc Huy',
    isPlaceholder: true,
  },
  education: {
    summary:
      'B.Sc. in Computer Science (Information Security), VNU-HCM University of Science (HCMUS), 2026',
    institution: 'VNU-HCM University of Science (HCMUS)',
    degree: 'B.Sc. in Computer Science',
    major: 'Computer Science',
    specialization: 'Information Security (Cyber Security)',
    graduationYear: '2026',
    classification: 'Good (Khá)',
    gpa: '7.38 / 10',
  },
  technicalInterests: [
    {
      title: 'Backend Engineering',
      summary:
        'Designing typed APIs, relational schemas, caching layers, and reliable asynchronous pipelines.',
    },
    {
      title: 'AI Engineering & Agents',
      summary:
        'Exploring LLM applications, RAG, tool calling, structured outputs, orchestration, and evaluation.',
    },
    {
      title: 'Application Security',
      summary:
        'Understanding secure software design, threat boundaries, and client/server trust assumptions from the ground up.',
    },
    {
      title: 'Cloud & Serverless Infrastructure',
      summary:
        'Building with containers, edge workers, distributed state, and reproducible deployment workflows.',
    },
  ],
  skillGroups: [
    {
      label: 'Comfortable with',
      items: [
        'Python',
        'TypeScript',
        'REST API development',
        'FastAPI',
        'SQL',
        'PostgreSQL',
        'Git',
        'Basic Docker',
        'Web application development',
      ],
    },
    {
      label: 'Familiar with',
      items: [
        'React',
        'Vite',
        'Redis',
        'Supabase',
        'Cloudflare Workers',
        'Hono',
        'pgvector',
        'SQLAlchemy',
        'Application security',
        'Serverless architecture',
      ],
    },
    {
      label: 'Currently learning',
      items: [
        'AI engineering',
        'LLM applications',
        'RAG',
        'AI agents',
        'Tool calling',
        'Structured outputs',
        'LangGraph',
        'MCP',
        'Agent evaluation',
        'Backend architecture',
        'Cloud infrastructure',
      ],
    },
  ] satisfies SkillGroup[],
  careerInterests: [
    'AI Engineering / AI Agents',
    'Backend Engineering / Software Engineering',
    'Application Security (AppSec)',
    'Cloud Engineering and infrastructure',
  ],
  careerGoalNote:
    'Interested in connecting AI systems with reliable backend architecture and practical software products.',
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'About', href: '/about/' },
    { label: 'Now', href: '/now/' },
  ] satisfies NavLink[],
  footerLinks: [{ label: 'Uses', href: '/uses/' }] satisfies NavLink[],
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/vyquochuy',
      icon: 'github',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vyquochuy/',
      icon: 'linkedin',
      external: true,
    },
  ] satisfies SocialLink[],
} as const;
