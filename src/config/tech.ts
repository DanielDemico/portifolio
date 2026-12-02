import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  Braces,
  Cable,
  ChartLine,
  Cloud,
  Cog,
  Database,
  FileSearch,
  FileSpreadsheet,
  Globe,
  Layers,
  ListChecks,
  Lock,
  MapPinned,
  Presentation,
  Radio,
  Route,
  Trees,
  Waypoints,
} from 'lucide-react'
import {
  siCelery,
  siCloudflare,
  siCss,
  siDjango,
  siDocker,
  siDotnet,
  siFastapi,
  siFlask,
  siFlyway,
  siGit,
  siGithubactions,
  siGnubash,
  siGo,
  siGooglecloud,
  siH3,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMaplibre,
  siMongodb,
  siMqtt,
  siNextdotjs,
  siNginx,
  siNumpy,
  siOllama,
  siOpencv,
  siOpenrouter,
  siPandas,
  siPolars,
  siPostgresql,
  siPydantic,
  siPytest,
  siPython,
  siPytorch,
  siQdrant,
  siRabbitmq,
  siReact,
  siScikitlearn,
  siSqlite,
  siTraefikproxy,
  siTypescript,
  siUv,
  siVite,
  siYolo,
  type SimpleIcon,
} from 'simple-icons'

/**
 * Catálogo ÚNICO de tecnologias: habilidades (skills.ts), projetos (projects.ts) e
 * experiências (experience.ts) apontam para estes ids. Assim o nome e o ícone são sempre os mesmos.
 *
 * - Ícones de marca: Simple Icons (CC0), só o desenho, sempre em `currentColor` (sem a cor da marca:
 *   o site usa apenas a paleta própria).
 * - Sem ícone de marca disponível (ex.: AWS, SQL Server), usamos um ícone genérico do lucide.
 * - Sem `label`: o nome é traduzido e vem de `t.tech.<id>` nos locales.
 */
export type TechIcon = { si: SimpleIcon } | { lucide: LucideIcon }
export type TechDef = { icon: TechIcon; label?: string }

const brand = (si: SimpleIcon, label: string): TechDef => ({ icon: { si }, label })
const generic = (lucide: LucideIcon, label?: string): TechDef => ({ icon: { lucide }, label })

export const tech = {
  // Linguagens e backend
  python: brand(siPython, 'Python'),
  go: brand(siGo, 'Go'),
  csharp: brand(siDotnet, 'C#'),
  dotnet: brand(siDotnet, '.NET'),
  efcore: brand(siDotnet, 'EF Core'),
  fastapi: brand(siFastapi, 'FastAPI'),
  django: brand(siDjango, 'Django'),
  flask: brand(siFlask, 'Flask'),
  chi: generic(Route, 'chi'),
  pydantic: brand(siPydantic, 'Pydantic'),
  rest: generic(Braces, 'REST API'),
  websocket: generic(Cable, 'WebSocket'),
  mqtt: brand(siMqtt, 'MQTT'),
  rabbitmq: brand(siRabbitmq, 'RabbitMQ'),
  celery: brand(siCelery, 'Celery'),

  // Dados e bancos
  postgresql: brand(siPostgresql, 'PostgreSQL'),
  postgis: generic(MapPinned, 'PostGIS'),
  sqlserver: generic(Database, 'SQL Server'),
  sqlite: brand(siSqlite, 'SQLite'),
  mongodb: brand(siMongodb, 'MongoDB'),
  qdrant: brand(siQdrant, 'Qdrant'),
  flyway: brand(siFlyway, 'Flyway'),
  pandas: brand(siPandas, 'pandas'),
  polars: brand(siPolars, 'Polars'),
  numpy: brand(siNumpy, 'NumPy'),
  matplotlib: generic(ChartLine, 'Matplotlib'),
  h3: brand(siH3, 'H3'),
  excel: generic(FileSpreadsheet, 'Excel'),
  powerpoint: generic(Presentation, 'PowerPoint'),

  // IA e visão computacional
  pytorch: brand(siPytorch, 'PyTorch'),
  yolo: brand(siYolo, 'YOLO'),
  opencv: brand(siOpencv, 'OpenCV'),
  scikitlearn: brand(siScikitlearn, 'scikit-learn'),
  lightgbm: generic(Trees, 'LightGBM'),
  ortools: generic(Waypoints, 'OR-Tools'),
  rag: generic(FileSearch, 'RAG'),
  ollama: brand(siOllama, 'Ollama'),
  openrouter: brand(siOpenrouter, 'OpenRouter'),

  // DevOps e nuvem
  docker: brand(siDocker, 'Docker'),
  dockercompose: brand(siDocker, 'Docker Compose'),
  linux: brand(siLinux, 'Linux'),
  bash: brand(siGnubash, 'Bash'),
  systemd: generic(Cog, 'systemd'),
  gcp: brand(siGooglecloud, 'GCP'),
  aws: generic(Cloud, 'AWS'),
  nginx: brand(siNginx, 'Nginx'),
  traefik: brand(siTraefikproxy, 'Traefik'),
  mediamtx: generic(Radio, 'MediaMTX'),
  githubactions: brand(siGithubactions, 'GitHub Actions'),
  git: brand(siGit, 'Git / GitHub'),
  uv: brand(siUv, 'uv'),

  // Segurança e qualidade
  cloudflare: brand(siCloudflare, 'Cloudflare'),
  jwt: brand(siJsonwebtokens, 'JWT'),
  pytest: brand(siPytest, 'pytest'),
  e2e: generic(ListChecks),
  reverseProxy: generic(Lock),
  edgeCdn: generic(Globe),
  acid: generic(Atom),

  // Frontend
  typescript: brand(siTypescript, 'TypeScript'),
  javascript: brand(siJavascript, 'JavaScript'),
  html: brand(siHtml5, 'HTML'),
  css: brand(siCss, 'CSS'),
  react: brand(siReact, 'React'),
  nextjs: brand(siNextdotjs, 'Next.js'),
  vite: brand(siVite, 'Vite'),
  deckgl: generic(Layers, 'deck.gl'),
  maplibre: brand(siMaplibre, 'MapLibre'),
} satisfies Record<string, TechDef>

export type TechId = keyof typeof tech

/** Tecnologias cujo nome é traduzido (sem `label` no catálogo): o texto fica em `t.tech`. */
export type TranslatedTechId = 'e2e' | 'reverseProxy' | 'edgeCdn' | 'acid'

/**
 * Item de uma stack: só o id, ou o id com um rótulo específico
 * (ex.: `['react', 'React 19']`, `['cloudflare', 'Cloudflare Tunnel']`).
 */
export type StackItem = TechId | readonly [TechId, string]

export const stackId = (item: StackItem): TechId => (typeof item === 'string' ? item : item[0])
