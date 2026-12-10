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

export const SITE = {
  name: 'Vy Quoc Huy',
  headline: 'Software Engineer | AI Engineering Enthusiast',
  bio: "I'm a Computer Science graduate with an interest in backend engineering, AI engineering, and application security. I enjoy learning how systems work, connecting concepts across different technical domains, and building practical projects to apply what I learn. I'm currently expanding my knowledge of backend systems, AI agents, and software engineering.",
  location: 'Thu Duc City, Ho Chi Minh City, Vietnam',
  email: 'vyquochuy3005@gmail.com',
  defaultSiteUrl: 'https://vyquochuy-portfolio.pages.dev',
  defaultDescription:
    'Personal engineering portfolio and technical knowledge hub of Vy Quoc Huy — backend engineering, AI engineering, and application security.',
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
    {
      label: 'Email',
      href: 'mailto:vyquochuy3005@gmail.com',
      icon: 'mail',
      external: false,
    },
  ] satisfies SocialLink[],
} as const;
