import { experience } from './experience'
import { projects } from './projects'
import { stackId, type TechId } from './tech'

/**
 * Grupos da seção "Habilidades", na ordem do site. O nome de cada grupo fica em
 * `t.skills.groups.<key>` nos locales; os itens são ids do catálogo (tech.ts).
 *
 * Regra: TODA tecnologia usada num projeto ou numa experiência precisa aparecer aqui.
 * Em desenvolvimento, o console avisa se alguma ficar de fora.
 */
export const skillGroups = [
  {
    key: 'devops',
    items: ['docker', 'dockercompose', 'linux', 'bash', 'systemd', 'gcp', 'aws', 'nginx', 'traefik', 'mediamtx', 'githubactions', 'git', 'uv'],
  },
  {
    key: 'backend',
    items: ['python', 'go', 'csharp', 'dotnet', 'efcore', 'fastapi', 'django', 'flask', 'chi', 'pydantic', 'rest', 'websocket', 'mqtt', 'rabbitmq', 'celery'],
  },
  {
    key: 'security',
    items: ['cloudflare', 'reverseProxy', 'edgeCdn', 'jwt', 'pytest', 'e2e', 'acid'],
  },
  {
    key: 'data',
    items: ['postgresql', 'postgis', 'sqlserver', 'sqlite', 'mongodb', 'qdrant', 'flyway', 'pandas', 'polars', 'numpy', 'matplotlib', 'h3', 'excel', 'powerpoint'],
  },
  {
    key: 'ai',
    items: ['pytorch', 'yolo', 'opencv', 'scikitlearn', 'lightgbm', 'ortools', 'rag', 'ollama', 'openrouter'],
  },
  {
    key: 'frontend',
    items: ['typescript', 'javascript', 'html', 'css', 'react', 'nextjs', 'vite', 'deckgl', 'maplibre'],
  },
] as const satisfies readonly { key: string; items: readonly TechId[] }[]

export type SkillGroupKey = (typeof skillGroups)[number]['key']

// Checagem em desenvolvimento: avisa se uma stack de projeto/experiência não está nas habilidades.
if (import.meta.env.DEV) {
  const listed = new Set<TechId>(skillGroups.flatMap((g) => g.items))
  const used = [
    ...projects.map((p) => [p.key, p.stack] as const),
    ...experience.map((e) => [e.key, e.stack] as const),
  ]
  for (const [owner, stack] of used) {
    const missing = stack.map(stackId).filter((id) => !listed.has(id))
    if (missing.length) console.warn(`[skills] "${owner}" usa tecnologias fora das habilidades: ${missing.join(', ')}`)
  }
}
