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
    tagline:
      'I set up containerized cloud environments (GCP and AWS), configure edge layers and build automations and end-to-end tests to keep applications secure, lean and resilient in production.',
    ctaPrimary: 'See my work',
    location: 'Tupã - Brazil',
  },
  about: {
    eyebrow: '01 — About',
    title: 'A little about me',
    paragraphs: [
      "I'm Daniel Demico, a technology professional with a degree in Big Data in Agribusiness from FATEC Shunji Nishimura, focused on DevOps, cloud infrastructure and application security. My background combines software engineering, automation and applied research: I held a FAPESP undergraduate research fellowship (SB100 Project), where I worked on RAG architectures with hallucination control for LLMs, an experience that strengthened my rigor in empirical validation and system reliability. I also worked in the Market Intelligence area at Jacto Portáteis, building automations and data extraction pipelines in Python aimed at scaling up and removing operational bottlenecks.",
      "At Sinalterra, where I'm a co-founder and developer, I contributed directly to the containerization, production operation and evolution of the platform's cloud infrastructure — taking part from the initial architecture on AWS (EC2, RDS, Docker, Nginx, Celery and RabbitMQ) through the migration to Google Cloud Platform (Cloud Run, Cloud SQL, Cloud Storage and Artifact Registry). There, I worked on configuring the edge and security layer with Cloudflare (reverse proxy, CDN and SSL termination) and developed automated unit and end-to-end integration test suites to validate geospatial pipelines with real data. I work daily with Linux, Docker, Python, C# (.NET), PostgreSQL and Flyway, connecting development, automation and secure operations.",
    ],
  },
  skills: {
    eyebrow: '02 — Skills',
    title: 'Tools & technologies',
    subtitle: 'Everything I use at work and in the projects below, grouped by area.',
    /** Nome de cada grupo (a ordem e os itens ficam em src/config/skills.ts) */
    groups: {
      devops: 'DevOps & Cloud',
      backend: 'Backend & APIs',
      security: 'Security & Quality',
      data: 'Data & Databases',
      ai: 'AI & Computer Vision',
      frontend: 'Frontend',
    },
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
    /** Uma entrada por experiência (a ordem e a stack ficam em src/config/experience.ts) */
    items: {
      sinalterra: {
        period: '[Year] — Present',
        role: 'Developer',
        company: 'Sinalterra',
        description:
          "Containerization, production operation and evolution of the platform's cloud infrastructure: from the initial architecture on AWS (EC2, RDS, Docker, Nginx, Celery and RabbitMQ) to the migration to Google Cloud (Cloud Run, Cloud SQL, Cloud Storage and Artifact Registry). I set up the edge and security layer with Cloudflare (reverse proxy, CDN and SSL termination) and wrote unit and end-to-end integration test suites that validate geospatial pipelines with real data.",
      },
      jacto: {
        period: '2024 — 2025',
        role: 'Market Intelligence Intern',
        company: 'Jacto Portáteis',
        description:
          'Built Python automations and data extraction pipelines for the Market Intelligence team, aimed at gaining scale and removing operational bottlenecks.',
      },
    },
  },
  contact: {
    eyebrow: '05 — Contact',
    title: "Let's build something together",
    body: "If a problem has been keeping you up at night, it would be a pleasure to turn that headache into an elegant solution that simply works. Message me on WhatsApp and let's talk.",
    cta: 'Message me on WhatsApp',
    /** Mensagem que já aparece digitada ao abrir o WhatsApp. */
    whatsappMessage: "Hi! I came across your portfolio and I'd like to talk.",
  },
  /** Nomes de tecnologia que se traduzem (os demais ficam no catálogo, src/config/tech.ts) */
  tech: {
    e2e: 'Unit & E2E tests',
    reverseProxy: 'Reverse proxy & SSL',
    edgeCdn: 'Edge CDN & DNS',
    acid: 'ACID transactions',
  },
  footer: {
    rights: 'All rights reserved.',
  },
}

/** Formato do dicionário com valores `string` genéricos (não os literais do inglês). */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>
