import type { Dictionary } from '@/i18n/locales/en'
import type { StackItem } from './tech'

/**
 * Projetos do portfólio: tudo o que NÃO muda com o idioma (ano, stack, links, imagens).
 * Os textos (título, resumo, arquitetura, decisões...) ficam em src/i18n/locales/work.en.ts e work.pt.ts,
 * na chave `key` de cada projeto.
 *
 * Para adicionar um projeto:
 * 1. crie a entrada em work.en.ts e work.pt.ts (mesma chave);
 * 2. ponha as imagens em public/img/projects/<slug>/<nome>-<largura>.webp (uma por largura de `widths`);
 * 3. acrescente o projeto aqui, na ordem em que deve aparecer (do mais importante para o menos).
 */

export type ProjectKey = keyof Dictionary['work']

/**
 * - screen: print de tela (paisagem), ganha moldura de janela
 * - figure: gráfico/figura com fundo branco
 * - portrait: quadro vertical (9:16) de vídeo
 * - phone: print de celular, ganha moldura de aparelho
 */
export type ImageKind = 'screen' | 'figure' | 'portrait' | 'phone'

export type ProjectImage = {
  /** Chave do texto (alt + legenda) em work.<key>.images */
  id: string
  /** Caminho sem sufixo: o arquivo real é `${src}-${largura}.webp` */
  src: string
  /** Proporção original (largura × altura), usada no width/height do <img> para não haver salto de layout */
  w: number
  h: number
  /** Larguras disponíveis em disco (srcset) */
  widths: number[]
  kind: ImageKind
}

export type ProjectMeta = {
  key: ProjectKey
  /** Âncora na página /projects/ e nome da pasta das imagens */
  slug: string
  year: string
  /** Aparece nos destaques da página inicial */
  featured?: boolean
  /** Ids do catálogo (tech.ts); toda tecnologia usada aqui precisa estar em skills.ts */
  stack: StackItem[]
  /** Repositório público (sem ele, mostramos "repositório privado") */
  repo?: string
  images: ProjectImage[]
  /** Visual especial no lugar do print principal: o gráfico do backtest */
  visual?: 'chart'
}

const TELA = [1600, 960]
const CELULAR = [600, 360]

function img(slug: string, id: string, w: number, h: number, widths: number[], kind: ImageKind): ProjectImage {
  return { id, src: `/img/projects/${slug}/${id}`, w, h, widths, kind }
}

export const projects: ProjectMeta[] = [
  {
    key: 'amencovision',
    slug: 'amencovision',
    year: '2026',
    featured: true,
    stack: ['python', ['yolo', 'YOLO11-seg'], 'pytorch', 'opencv', 'flask', 'websocket', 'docker', 'nginx', 'mediamtx', ['cloudflare', 'Cloudflare Tunnel'], 'pytest'],
    images: [
      img('amencovision', 'dashboard', 2880, 1800, TELA, 'screen'),
      img('amencovision', 'deteccao', 2160, 1350, TELA, 'screen'),
      img('amencovision', 'curvas', 1890, 810, [1400, 800], 'figure'),
      img('amencovision', 'matriz', 1890, 1380, [1200, 720], 'figure'),
    ],
  },
  {
    key: 'vmPlatform',
    slug: 'vm-platform',
    year: '2026',
    featured: true,
    stack: ['go', 'traefik', 'docker', ['cloudflare', 'Cloudflare Tunnel'], 'systemd', 'sqlite', 'githubactions', 'bash', ['linux', 'Linux ARM']],
    images: [
      img('vm-platform', 'painel', 2880, 1800, TELA, 'screen'),
      img('vm-platform', 'trafego', 2880, 1800, TELA, 'screen'),
    ],
  },
  {
    key: 'fogo',
    slug: 'fogo',
    year: '2026',
    featured: true,
    stack: ['python', 'fastapi', 'lightgbm', 'scikitlearn', 'ortools', 'h3', 'mqtt', 'postgresql', 'react', 'deckgl', 'maplibre'],
    images: [
      img('fogo', 'argos', 2880, 1800, TELA, 'screen'),
      img('fogo', 'delfos', 2880, 1800, TELA, 'screen'),
      img('fogo', 'tv', 2880, 1800, TELA, 'screen'),
    ],
  },
  {
    key: 'kiplanto',
    slug: 'kiplanto',
    year: '2026',
    featured: true,
    stack: ['python', 'fastapi', 'scikitlearn', 'pandas', 'pydantic', 'sqlite', 'openrouter', 'react', 'typescript', 'vite', 'pytest', 'githubactions'],
    repo: 'https://github.com/AndreasTBerti/KiPlanto',
    images: [
      img('kiplanto', 'resultado', 2880, 1670, TELA, 'screen'),
      img('kiplanto', 'simulacao', 2880, 1400, TELA, 'screen'),
      img('kiplanto', 'login', 2880, 1800, TELA, 'screen'),
    ],
  },
  {
    key: 'cryptoSeer',
    slug: 'crypto-seer',
    year: '2025 — 2026',
    featured: true,
    stack: ['python', 'pandas', 'numpy', 'matplotlib', 'rest', 'docker', 'uv'],
    visual: 'chart',
    images: [img('crypto-seer', 'matplotlib', 1334, 675, [1200, 720], 'figure')],
  },
  {
    key: 'smartb100',
    slug: 'smartb100',
    year: '2025 — 2026',
    stack: ['python', 'fastapi', 'qdrant', 'ollama', 'rag', 'react', 'jwt', 'docker', 'nginx'],
    repo: 'https://github.com/DanielDemico/sb100_squad5',
    images: [],
  },
  {
    key: 'workoutOrganizer',
    slug: 'workout-organizer',
    year: '2026',
    stack: ['csharp', ['dotnet', '.NET 10'], 'efcore', ['react', 'React 19'], 'typescript', 'fastapi', 'sqlite', 'jwt', 'docker', 'nginx'],
    repo: 'https://github.com/DanielDemico/WorkoutOrganizer',
    images: [
      img('workout-organizer', 'treino', 1170, 2532, CELULAR, 'phone'),
      img('workout-organizer', 'musculos', 1170, 2532, CELULAR, 'phone'),
      img('workout-organizer', 'calendario', 1170, 2532, CELULAR, 'phone'),
    ],
  },
  {
    key: 'dynamicqr',
    slug: 'dynamicqr',
    year: '2026',
    stack: ['go', 'chi', 'mongodb', 'docker', 'javascript'],
    repo: 'https://github.com/DanielDemico/dynamicQR',
    images: [img('dynamicqr', 'painel', 2880, 1290, TELA, 'screen')],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

/** URL da página de projetos (barra final evita o redirecionamento do nginx). */
export const PROJECTS_PAGE = '/projects/'

export function projectUrl(p: ProjectMeta) {
  return `${PROJECTS_PAGE}#${p.slug}`
}

/** `src` com a maior largura + srcset com todas as larguras. */
export function imageSources(image: ProjectImage) {
  const sorted = [...image.widths].sort((a, b) => a - b)
  return {
    src: `${image.src}-${sorted[sorted.length - 1]}.webp`,
    srcSet: sorted.map((w) => `${image.src}-${w}.webp ${w}w`).join(', '),
  }
}
