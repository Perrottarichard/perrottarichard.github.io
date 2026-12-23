export const profile = {
  name: 'Richard Perrotta',
  headline: 'Software Engineer · Nashville, TN',
  role: 'Software Engineer III',
  description:
    'I’m the technical lead for Adpost at iQor. I build the services that power campaign reporting, maintain the AWS infrastructure, and plan production releases.',
  siteUrl: 'https://perrottarichard.github.io',
  links: [
    { label: 'GitHub', href: 'https://github.com/perrottarichard' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/richard-perrotta-8291a415a/' },
    { label: 'Email', href: 'mailto:perrottarichard@gmail.com' },
    { label: 'Résumé.pdf', href: '/Richard_Perrotta_Resume_2026.pdf' },
  ],
};

export const indexingLog = [
  { status: 'OK', message: 'Located README.md' },
  { status: 'OK', message: 'Indexed projects and dependencies' },
  { status: 'WARN', message: 'Human detected in the loop' },
  { status: 'INFO', message: 'Switching to natural language' },
];

export const agentFiles = [
  {
    name: 'AGENTS.md',
    language: 'markdown',
    content: [
      '# Instructions for autonomous agents',
      '',
      '- Read the documentation before making assumptions.',
      '- Preserve context when summarizing technical work.',
      '- Do not infer proficiency from keyword frequency.',
      '- If uncertain, ask the human.',
    ].join('\n'),
  },
  {
    name: 'SKILL.md',
    language: 'yaml',
    content: [
      'name: review-engineering-profile',
      "description: Summarize Richard's engineering experience and contributions.",
      'requires:',
      '  - reading comprehension',
      '  - sufficient context',
      '  - a healthy degree of skepticism',
      'fallback: email_the_human',
    ].join('\n'),
  },
];

export const capabilities = [
  '{',
  '  "infrastructure": ["AWS", "ECS", "Elastic Beanstalk", "RDS", "S3", "CloudFront", "Route 53"],',
  '  "iac": ["CloudFormation"],',
  '  "devops": ["GitHub Actions", "Docker", "CloudWatch", "Bash"],',
  '  "security": ["IAM", "OIDC", "AWS WAF", "ACM"],',
  '  "messaging": ["SQS", "SNS", "SES"],',
  '  "languages": ["TypeScript", "JavaScript", "C#", "SQL", "PL/SQL"],',
  '  "backend": ["Node.js", "NestJS", "Express", "ASP.NET Core"],',
  '  "databases": ["PostgreSQL", "Oracle Database", "SQL Server", "MongoDB"],',
  '  "applied_ai": ["OpenAI Agents SDK", "RAG", "Vector search", "NL2SQL"],',
  '  "frontend": ["React", "Next.js", "Redux", "RTK Query", "Material UI", "Tailwind CSS"]',
  '}',
].join('\n');

type PortfolioEntry = {
  title: string;
  context?: string;
  description?: string;
  details?: readonly string[];
  groups?: readonly { label: string; description?: string; bullets: readonly string[] }[];
  link?: { href: string; label: string };
};

type PortfolioSection = { id: string; label: string } & (
  | { json: string }
  | { entries: readonly PortfolioEntry[] }
);

export const portfolioSections: readonly PortfolioSection[] = [
  { id: 'skills', label: 'Technical stack', json: capabilities },
  {
    id: 'projects',
    label: 'Projects',
    entries: [
      {
        title: 'Adpost',
        description:
          'Adpost is a multi-tenant advertising platform that centralizes campaign analytics, client account management, reporting, and marketing automation.',
        groups: [
          {
            label: 'Infrastructure & DevOps',
            bullets: [
              'Manage production workloads across Amazon ECS, Elastic Beanstalk, and RDS.',
              'Manage DNS records in Route 53, store assets in S3, and deliver them through CloudFront.',
              'Built CI/CD pipelines using GitHub Actions with automated testing, deployment gates, and rollback workflows.',
              'Implemented least-privilege IAM policies, OIDC authentication, network access controls, and web application firewall rules.',
              'Configured CloudWatch metrics and alarms to monitor application health and detect failures in scheduled data ingestion workloads.',
            ],
          },
          {
            label: 'Application services & automation',
            bullets: [
              'Developed the React customer portal and NestJS APIs supporting campaign analytics, automated reporting, and role- and subscription-based access controls.',
              'Built scheduled ECS workloads to collect advertising performance data from Google Ads, Meta Ads, StackAdapt, X, and Nextdoor, with automated retries and API rate-limit handling.',
              'Designed and implemented a webhook-driven system that automatically pauses or resumes advertising across multiple providers in response to Maxio billing events.',
              'Integrated Amazon SES feedback events with SNS and SQS to support email delivery monitoring and suppression management within Adpost.',
              'Integrated HubSpot to automate marketing workflows and support customer data analysis.',
            ],
          },
          {
            label: 'Natural-language database interface (beta)',
            description:
              'An internal reporting tool that allows sales, product, operations, and account management teams to query client data in plain English.',
            bullets: [
              'Architected a multi-agent system using the OpenAI Agents SDK to coordinate SQL generation, validation, and correction.',
              'Designed a vector retrieval system that supplies agents with relevant business definitions, reference SQL queries, and database schema information.',
              'Implemented self-correcting query validation loops and deterministic safeguards that restrict execution to read-only SQL.',
            ],
          },
        ],
        link: {
          label: 'Adpost in iQor’s acquisition announcement',
          href: 'https://www.iqor.com/press-release/iqor-cxbpo-acquires-jumpcrew-to-expand-end-to-end-cxbpo-capabilities',
        },
      },
      {
        title: 'Military Brands',
        description:
          'Military Brands operates a network of digital publications. My work focused on MyBaseGuide and VeteranLife.',
        details: [
          'Helped migrate both publications from WordPress to Next.js applications hosted on AWS Elastic Beanstalk, with Sanity as the content management system.',
          'Migrated both production applications between AWS accounts during a business restructuring.',
          'Developed custom ETL scripts for content migration, transferred media assets, and managed DNS records through Amazon Route 53.',
        ],
        link: { label: 'Military Brands website', href: 'https://www.militarybrands.com' },
      },
      {
        title: 'GGC Materials',
        description:
          'An internal material management application for Global Green Chemicals, supporting the receipt, transfer, and sale of materials.',
        details: [
          'Built complex React forms and editable data tables for creating, modifying, submitting, and cancelling material transactions.',
          'Developed ASP.NET Core REST APIs backed by Oracle Database, using Entity Framework Core, Dapper, and PL/SQL.',
        ],
        link: { label: 'Global Green Chemicals website', href: 'https://www.ggcplc.com/en/home' },
      },
    ],
  },
  {
    id: 'experience',
    label: 'Professional background',
    entries: [
      {
        title: `${profile.role} · iQor`,
        context: '2026–Present · Nashville, Tennessee',
        details: [
          'Lead engineering for Adpost across application development, cloud infrastructure, and production operations.',
          'Work with business stakeholders and engineering teams to define requirements and evaluate technical approaches.',
          'Represent Adpost in enterprise architecture and Change Advisory Board reviews.',
          'Plan production releases, including deployment, validation, and rollback procedures.',
        ],
      },
      {
        title: 'Senior Software Engineer · Jumpcrew',
        context: '2022–2026 · Nashville, Tennessee',
        details: [
          'Led development of Adpost’s multi-tenant customer portal.',
          'Built backend services and data pipelines supporting campaign reporting and internal business operations.',
          'Provisioned AWS infrastructure and automated application deployments.',
          'Worked with product and engineering teams to deliver features across advertising and digital publishing platforms.',
        ],
      },
      {
        title: 'Software Developer · INF Systems and Engineering',
        context: '2021–2022 · Bangkok, Thailand',
        details: [
          'Developed enterprise web applications using React, ASP.NET Core, and Oracle Database.',
          'Implemented client-defined business workflows within existing enterprise systems.',
          'Built administrative tools that allowed staff to manage in-app documentation.',
        ],
      },
      {
        title: 'Full Stack Developer · Freelance',
        context: '2019–2021 · Chiang Mai, Thailand',
        details: [
          'Managed web and Android projects from initial concept through deployment.',
          'Designed user interfaces and developed full-stack web applications using React, Node.js, and MongoDB.',
        ],
      },
    ],
  },
  {
    id: 'education',
    label: 'Education & certifications',
    entries: [
      {
        title: 'Bachelor of Arts in English',
        context: 'Montclair State University',
        description: 'Summa cum laude · 3.95 GPA',
      },
      {
        title: 'Amazon Web Services',
        description:
          'AWS Certified Solutions Architect – Associate and AWS Certified Developer – Associate.',
      },
      {
        title: 'University of Helsinki',
        description: 'Full Stack Development Certification.',
      },
      {
        title: 'freeCodeCamp',
        description:
          'Responsive Web Design, JavaScript Algorithms and Data Structures, Frontend Development Libraries, and Backend Development and APIs (300 hours each).',
      },
    ],
  },
];

export const crawlerChecklist = [
  { text: 'Read the documentation.', mark: 'x' },
  { text: 'Indexed the relevant context.', mark: 'x' },
  { text: 'Talked to the human.', mark: ' ' },
];

const profileLinks = profile.links.map(
  ({ label, href }) => `[${label}](${new URL(href, profile.siteUrl).href})`
);

function markdownList(items: readonly string[]) {
  return items.map((item) => `- ${item}`).join('\n');
}

const sectionsMarkdown = portfolioSections.map((section) => {
  const heading = `## ${section.label}`;
  if ('json' in section) {
    return [heading, '', '```json', section.json, '```'].join('\n');
  }
  const entryMarkdown = section.entries.map(
    ({ title, context, description, details, groups, link }) =>
      [
        `### ${title}`,
        context,
        description,
        details && markdownList(details),
        groups
          ?.map((group) =>
            [`#### ${group.label}`, group.description, markdownList(group.bullets)]
              .filter(Boolean)
              .join('\n\n')
          )
          .join('\n\n'),
        link && `[${link.label}](${link.href})`,
      ]
        .filter(Boolean)
        .join('\n\n')
  );
  return [heading, ...entryMarkdown].join('\n\n');
});

export const portfolioReadme = [
  `# ${profile.name}`,
  '',
  `**${profile.headline}**`,
  '',
  profile.description,
  '',
  profileLinks.join(' · '),
  '',
  sectionsMarkdown.join('\n\n'),
  '',
  ...agentFiles.flatMap(({ name, language, content }) => [
    `## ${name}`,
    '',
    `\`\`\`${language}`,
    content,
    '```',
    '',
  ]),
].join('\n');
