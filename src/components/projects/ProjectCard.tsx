import { ArrowUpRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import type { ProjectMeta } from '@/config/projects'
import { SpotlightCard } from '@/components/ui/primitives'
import { CardVisual, Tags, useProjectText } from './parts'

type ProjectCardProps = {
  project: ProjectMeta
  href: string
  /** Clique normal (sem Ctrl/⌘/Shift): troca de visão na própria página em vez de navegar */
  onOpen?: () => void
  /** Número do projeto na grade (01, 02…) */
  index?: number
  /** h3 na home (dentro da seção), h2 na página de projetos */
  as?: 'h2' | 'h3'
  /** atributo sizes do print (quanto o card ocupa na tela) */
  sizes?: string
}

/** Card de projeto: print (ou gráfico/capa), categoria, título, resumo e stack. O card inteiro é o link. */
export function ProjectCard({
  project,
  href,
  onOpen,
  index,
  as: Heading = 'h3',
  sizes = '(min-width: 1024px) 380px, (min-width: 768px) 46vw, 92vw',
}: ProjectCardProps) {
  const { t } = useI18n()
  const text = useProjectText(project)

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onOpen()
  }

  return (
    <SpotlightCard className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
        <CardVisual project={project} sizes={sizes} />
        {index !== undefined && (
          <span className="absolute top-3 left-3 z-[2] rounded-full border border-border bg-bg/85 px-2.5 py-1 font-mono text-[11px] text-primary backdrop-blur">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
          {text.category} · {project.year}
        </p>
        <Heading className="mt-2 text-xl font-bold text-fg sm:text-2xl">
          {/* link "esticado": o card inteiro é clicável, com foco visível no card */}
          <a
            href={href}
            onClick={onClick}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            {text.title}
          </a>
        </Heading>
        <p className="mt-3 flex-1 text-muted">{text.summary}</p>
        <Tags items={project.stack.slice(0, 5)} className="mt-5" />
        <span className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-fg transition-colors group-hover:text-primary">
          {t.projects.details}
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </SpotlightCard>
  )
}
