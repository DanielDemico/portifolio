import type { StackItem } from './tech'

/**
 * Experiências profissionais, da mais recente para a mais antiga.
 * Período, cargo e descrição ficam em `t.experience.items.<key>` nos locales;
 * aqui só o que não muda com o idioma (a stack, com ids do catálogo em tech.ts).
 */
export const experience = [
  {
    key: 'sinalterra',
    stack: ['python', 'csharp', 'postgresql', 'flyway', 'docker', 'nginx', 'celery', 'rabbitmq', 'aws', 'gcp', 'cloudflare', 'pytest', 'linux'],
  },
  {
    key: 'jacto',
    stack: ['python', 'pandas', 'polars', 'excel', 'powerpoint', 'html', 'css', 'javascript'],
  },
] as const satisfies readonly { key: string; stack: readonly StackItem[] }[]

export type ExperienceKey = (typeof experience)[number]['key']
