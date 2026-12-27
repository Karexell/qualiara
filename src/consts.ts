export const SITE = {
  name: 'Qualiara',
  tagline: 'A Research Institution on Synthetic Intelligence & Human Consciousness',
  description:
    'Qualiara is an online-only research hub studying artificial intelligence, philosophy of mind, cognitive neuroscience, and synthetic qualia.',
  email: 'submissions@qualiara.org',
  social: {
    x: 'https://x.com/qualiara',
    linkedin: 'https://www.linkedin.com/company/qualiara',
  },
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  // Hero visual: local WebP in public/hero/ (re-encoded from the source JPEG:
  // 1.97MB to 89KB). Decorative by design: the empty alt attribute is the
  // correct WCAG treatment for an atmospheric image and tells assistive
  // technology to skip it. Give it descriptive text instead if it ever becomes
  // informative.
  heroImage: '/hero/landing-page-image.webp',
  heroImageAlt: '',
} as const;

export const NAV_LINKS = [
  { label: 'Manifesto', href: '/manifesto' },
  { label: 'Research Archive', href: '/research' },
  { label: 'Essays', href: '/essays' },
  { label: 'Topics', href: '/topics' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const TOPIC_TAGS = [
  'PHILOSOPHY OF MIND',
  'NEURO-AI',
  'SYNTHETIC QUALIA',
  'ARXIV',
  'STANFORD HAI',
  'OPEN SCIENCE',
];
