export type Project = {
  id: string;
  title: string;
  link: string | null;
  isActive: boolean;
  noLinkText?: string;
  desc_short: string;
  desc_full: string;
  featured_image: string;
  tech: string[];
  features: string[];
};

export const data: Project[] = [
  {
    id: 'adpost',
    title: 'Adpost',
    link: 'https://adpost.io',
    isActive: true,
    desc_short:
      'This project is both a customer-facing analytics dashboard/content management suite, as well as an administrative client management system. My current full-time responsiblities are focused on developing this system.',
    desc_full:
      'A customer analytics dashboard and content management platform with an administrative portal. Customers can view ad campaign performance and manage content for their business directory landing pages, while administrators manage users, edit customer content, access analytics, send bulk reports, and control feature availability across published pages.',
    featured_image: '/assets/featured/adpostFeatured.svg',
    tech: ['NestJS', 'Typescript', 'React', 'AWS', 'Postgres', 'Github Actions', 'NextJS'],
    features: [
      'NL2SQL vector search/RAG feature for internal BI',
      'Containerized data collectors for 3rd-party ad platforms.',
      'Expanded and maintained a CI/CD pipeline.',
      'Robust transactional, lifecycle, notification, and marketing email system with event-driven delivery tracking, suppressions, and unsubscribe handling.',
      'Engineered analytics data visualizations with support for fixed and custom date range filtering to improve insights and reporting.',
      'Integrated ad metric ingestion pipelines supporting major vendors including Google, X, Meta, Nextdoor, and Stackadapt.',
      'Created custom React components and hooks to encapsulate shared logic and enhance code maintainability.',
      'Integrated Hubspot CRM for unified marketing automation workflows and internal data analysis.',
      'Optimized query and mutation caching for high-performance data access and reduced network overhead.',
      'Implemented role-based access control and subscription-based feature gating to enforce product-tier boundaries.',
      'Automated scheduled and transactional email reporting to notify customers and internal stakeholders of key system events.',
    ],
  },
  {
    id: 'nextdooradvantage',
    title: 'Nextdoor Advantage',
    link: null,
    isActive: false,
    noLinkText: 'Beta',
    desc_short:
      'Sister system to Adpost.io and a proprietary extension of Nextdoor Ad Manager (NAM). Currently in Beta.',
    desc_full:
      'Sister system to Adpost.io and a proprietary extension of Nextdoor Ad Manager (NAM). Currently in Beta.',
    featured_image: '/assets/featured/nextpostFeatured.jpeg',
    tech: ['NestJS', 'Typescript', 'React', 'Redux', 'AWS', 'Postgres', 'Github Actions'],
    features: [
      'Mirrored NAM data models for queue-based data synchronization workers.',
      'Provisioned core cloud infrastructure (database, DNS, container services) to support n-tier application development',
      'Engineered a lead reporting tool using IMAP, Puppeteer, and CSV parsing to workaround supported API limitations.',
      'Developed a CI/CD deployment pipeline to automate testing and release cycles.',
      'Implemented secure authentication and authorization mechanisms using modern identity standards.',
      'Developed reusable, intuitive, and performant UI components to streamline frontend development and enhance user experience.',
      'Built analytics data visualizations with support for fixed and custom date ranges at the advertiser and campaign levels.',
      'Optimized query and mutation caching for high-performance data access and reduced network overhead.',
      'Implemented role-based access control and subscription-based feature gating to enforce product-tier boundaries.',
      'Automated scheduled and transactional email reporting to notify customers and internal stakeholders of key system events.',
    ],
  },
  {
    id: 'militarybrands',
    title: 'Military Brands',
    link: 'https://www.militarybrands.com',
    isActive: true,
    desc_short:
      'Umbrella brand for mybaseguide.com, veteranlife.com, and milspouses.com web projects. They function as a marketing solution that connects advertisers to the military community.',
    desc_full:
      'Umbrella brand for mybaseguide.com, veteranlife.com, and milspouses.com web projects. They function as a marketing solution that connects advertisers to the military community.',
    featured_image: '/assets/featured/militaryBrandsFeatured.jpeg',
    tech: ['NextJS', 'SEO', 'SSR', 'AWS', 'Sanity CMS', 'Google Ads', 'Github Actions'],
    features: [
      'Migrated isolated WordPress applications into a unified Sanity CMS dataset powering several Next.js frontends.',
      'Enabled server-side rendering (SSR) to improve SEO performance and crawlability.',
      'Developed a custom Sanity Studio to support flexible, back-office content management workflows.',
      'Implemented a publish-once content model to distribute content across multiple domains efficiently.',
      'Integrated with Adpost.io to support external ad syndication and management.',
    ],
  },
  {
    id: 'zbestpest',
    title: 'Z Best Pest',
    link: 'https://www.zbestpestnj.com',
    isActive: true,
    desc_short:
      'SEO-friendly, statically generated landing page for a local pest control company, rebuilt on Astro for near-zero client-side JavaScript. Modernized visual design with a bridge to 3rd party pest management software.',
    desc_full:
      'SEO-friendly landing page developed for a local pest control company to promote exposure in the local market and provide a bridge to 3rd party pest management software. Migrated from a client-rendered React SPA to a statically generated Astro site with a modernized, minimal visual design, cutting client-side JavaScript to a handful of small vanilla-JS interactions while keeping the site simple, stylish, and performant.',
    featured_image: '/assets/featured/zbestpest_logo.svg',
    tech: ['Astro', 'Tailwind CSS', 'Vanilla JavaScript', 'SEO', 'a11y', 'Netlify'],
    features: [
      'Astro static site generation, prerendering fully-rendered HTML for improved SEO and load performance.',
      'Vanilla JavaScript and Tailwind CSS v4, no client-side framework runtime.',
      'Modernized the visual design with a new layout, typography, and brand-accurate color system while preserving all existing content.',
      'Added structured data (JSON-LD) plus Open Graph and Twitter meta tags to improve search engine visibility and link previews.',
      'Implemented a fully responsive design optimized for mobile to large desktop screens.',
      'Effortless deployment through Github and Netlify.',
      'Simple SMB landing page focused on driving calls and quote requests.',
    ],
  },
  {
    id: 'ggc',
    title: 'GGC Materials',
    link: 'https://www.ggcplc.com/en/home',
    isActive: true,
    noLinkText: 'Live (private)',
    desc_short:
      'Internal application built for Global Green Chemicals, a Southeast Asian oleochemical company. It enables tracking of various material receiving, transfer, and sales transactions between multiple internal systems and 3rd party vendors.',
    desc_full:
      'Internal application built for Global Green Chemicals, a Southeast Asian oleochemical company. It enables tracking of various material receiving, transfer, and sales transactions between multiple internal systems and 3rd party vendors.',
    featured_image: '/assets/featured/ggcFeatured.svg',
    tech: [
      'Javascript',
      'React',
      'Redux',
      '.Net Core',
      'C#',
      'Oracle PS/SQL',
      'RTK Query',
      'Material-UI',
    ],
    features: [
      'Enabled viewing, editing, deleting, and exporting of various tabular data formats to improve data management capabilities.',
      'Developed reusable React components using Material UI v5 for date pickers, autocomplete, selects, checkboxes, radio buttons, textfields, and dialogs.',
      'Built APIs with ASP.NET Core leveraging both Entity Framework Core and Dapper ORMs for flexible data access.',
      'Authored complex SQL queries and scripts for Oracle SQL and Microsoft SQL Server to support backend operations.',
      'Implemented Role-Based Access Control (RBAC) with integrated frontend modules and backend APIs to enforce security policies.',
      'Created a Theme Builder module empowering administrators to manage dynamic, system-wide themes selectable by end-users.',
      'Integrated multi-factor RSA SecurID authentication to enhance system security.',
    ],
  },
];
