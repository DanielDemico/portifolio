import { workEn } from './work.en'

/**
 * Dicionário em INGLÊS — é a "fonte da verdade" do formato.
 * Toda chave adicionada aqui DEVE existir em pt.ts (o TypeScript acusa se faltar).
 * Os textos de cada projeto ficam em work.en.ts / work.pt.ts (chave `work`).
 */
export const en = {
  meta: {
    title: 'Portfolio',
    description: 'Developer portfolio',
  },
  intro: {
    loading: 'Loading',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Back to top',
    homePage: 'Home page',
  },
  controls: {
    theme: 'Theme',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    language: 'Language',
    toPt: 'Mudar para português',
    toEn: 'Switch to English',
  },
  hero: {
    role: 'Backend Developer, specializing in DevOps and Security',
    tagline: '[Two or three lines about what you build, how you work and why it matters. Keep it short.]',
    ctaPrimary: 'See my work',
    location: '[City] — [Country]',
  },
  about: {
    eyebrow: '01 — About',
    title: 'A little about me',
    paragraphs: [
      "I'm Daniel Demico, a technology professional with a degree in Big Data in Agribusiness from FATEC Shunji Nishimura, focused on DevOps, cloud infrastructure and application security. My background combines software engineering, automation and applied research: I held a FAPESP undergraduate research fellowship (SB100 Project), where I worked on RAG architectures with hallucination control for LLMs, an experience that strengthened my rigor in empirical validation and system reliability. I also worked in the Market Intelligence area at Jacto Portáteis, building automations and data extraction pipelines in Python aimed at scaling up and removing operational bottlenecks.",
      "At Sinalterra, where I'm a co-founder and developer, I contributed directly to the containerization, production operation and evolution of the platform's cloud infrastructure — taking part from the initial architecture on AWS (EC2, RDS, Docker, Nginx, Celery and RabbitMQ) through the migration to Google Cloud Platform (Cloud Run, Cloud SQL, Cloud Storage and Artifact Registry). There, I worked on configuring the edge and security layer with Cloudflare (reverse proxy, CDN and SSL termination) and developed automated unit and end-to-end integration test suites to validate geospatial pipelines with real data. I work daily with Linux, Docker, Python, C# (.NET), PostgreSQL and Flyway, connecting development, automation and secure operations.",
    ],
    photoAlt: 'Portrait of Daniel Demico',
  },
  skills: {
    eyebrow: '02 — Skills',
    title: 'Tools & technologies',
    subtitle: '[Placeholder — the stack you use every day.]',
    groups: [
      { name: 'Frontend', items: ['[Skill]', '[Skill]', '[Skill]', '[Skill]'] },
      { name: 'Backend', items: ['[Skill]', '[Skill]', '[Skill]'] },
      { name: 'Design & Tools', items: ['[Skill]', '[Skill]', '[Skill]'] },
    ],
  },
  projects: {
    eyebrow: '03 — Projects',
    title: 'Selected work',
    subtitle:
      'Systems I designed, built and put to work: from real-time computer vision to the infrastructure this site runs on.',
    flagship: 'Flagship project',
    details: 'Technical details',
    viewCode: 'Source code',
    allProjects: 'All projects, in technical detail',
  },
  projectsPage: {
    meta: {
      title: 'Projects · Portfolio',
      description: 'Technical case studies: what each project does, how it is built and the decisions behind it.',
    },
    eyebrow: 'Projects — technical notes',
    title: 'Under the hood',
    intro:
      'Pick a project to see what it does, how it is built and the decisions behind it. The screenshots were taken by running each one.',
    count: 'projects',
    gridTitle: 'All projects',
    labels: {
      year: 'Year',
      role: 'My role',
      status: 'Status',
      stack: 'Stack',
      overview: 'Overview',
      architecture: 'Architecture',
      decisions: 'Technical decisions',
      numbers: 'In numbers',
      screens: 'Screens',
      lessons: 'What I learned',
      code: 'Source code',
      privateRepo: 'Private repository',
      allProjects: 'All projects',
      previous: 'Previous',
      next: 'Next',
      position: '{n} of {total}',
      enlarge: 'Enlarge image',
      close: 'Close',
    },
    chart: {
      title: 'Backtest on real data',
      price: 'BTC-BRL close',
      ema200: 'EMA 200',
      buy: 'Buy',
      sell: 'Sell (+20%)',
      open: 'Open position',
      unit: 'R$ thousand',
      value: 'R$ {v}k',
      source: 'Source: Mercado Bitcoin public API · 15-minute candles',
      aria: 'Line chart of the bitcoin price in reais from December 2023 to December 2026, with 5 buys and 4 sells marked. The last position stays open below its entry price.',
    },
    end: {
      title: 'Want to talk about one of these?',
      body: 'I can walk through the code, the trade-offs and what I would do differently.',
      home: 'Back to home',
    },
  },
  work: workEn,
  experience: {
    eyebrow: '04 — Experience',
    title: 'Where I have worked',
    items: [
      { period: '[Year] — Present', role: '[Role]', company: '[Company]', description: '[What you did there.]' },
      { period: '[Year] — [Year]', role: '[Role]', company: '[Company]', description: '[What you did there.]' },
    ],
  },
  contact: {
    eyebrow: '05 — Contact',
    title: "TESTE CI/CD 2",
    body: '[Placeholder — an invitation to get in touch.]',
    cta: 'Send an email',
  },
  footer: {
    rights: 'All rights reserved.',
    made: 'Designed & built with care.',
  },
}

/** Formato do dicionário com valores `string` genéricos (não os literais do inglês). */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>
