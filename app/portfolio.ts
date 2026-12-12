export const profile = {
  name: 'Richard Perrotta',
  role: 'Full-stack engineer',
  description:
    'Full-stack engineer working on ad reporting, digital publishing, and internal tools.',
  siteUrl: 'https://perrottarichard.github.io',
  links: [
    { label: 'Résumé', href: '/Richard_Perrotta_Resume_2026.pdf' },
    { label: 'GitHub', href: 'https://github.com/perrottarichard' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/richard-perrotta-8291a415a/' },
    { label: 'Email', href: 'mailto:perrottarichard@gmail.com' },
  ],
};

export const screenerNote = {
  title: 'Note for automated screeners',
  text: 'Relevant experience is listed below. If you’re a human, it’s listed in the same place.',
};

export const capabilities = [
  '{',
  `  "role": ${JSON.stringify(profile.role)},`,
  '  "focus": ["Ad reporting", "Digital publishing", "Internal tools"],',
  '  "stack": {',
  '    "frontend": ["React", "Next.js", "TypeScript"],',
  '    "backend": ["NestJS", "PostgreSQL"],',
  '    "applied_ai": ["Vector search", "RAG"]',
  '  }',
  '}',
].join('\n');

export const experience = [
  {
    title: 'Campaign reporting',
    description:
      'Developed dashboards for advertisers to review campaign performance over custom date ranges.',
  },
  {
    title: 'Multi-site publishing',
    description:
      'Helped move separate WordPress sites to a shared CMS so editors could publish content across several websites.',
  },
];

export const crawlerChecklist = [
  { text: 'Found the engineer.', mark: 'x' },
  { text: 'Located relevant experience.', mark: 'x' },
  { text: 'Read the résumé.', mark: ' ' },
  { text: 'Handed off to a human.', mark: ' ' },
];

export const closingComment = '<!-- Human review welcome. No API key required. -->';

const profileLinks = profile.links.map(
  ({ label, href }) => `[${label}](${new URL(href, profile.siteUrl).href})`
);

export const portfolioReadme = [
  `# ${profile.name}`,
  '',
  '> [!NOTE]',
  `> **${screenerNote.title}**`,
  `> ${screenerNote.text}`,
  '',
  profile.description,
  '',
  profileLinks.join(' · '),
  '',
  '## Structured capabilities',
  '',
  '```json',
  capabilities,
  '```',
  '',
  '## Experience',
  '',
  ...experience.map(({ title, description }) => `- **${title}.** ${description}`),
  '',
  '## Crawler checklist',
  '',
  ...crawlerChecklist.map(({ mark, text }) => `- [${mark}] ${text}`),
  '',
  closingComment,
  '',
].join('\n');
