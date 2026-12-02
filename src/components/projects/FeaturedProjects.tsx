import { ArrowRight } from 'lucide-react'
import { useI18n } from '@/i18n/I18nProvider'
import { featuredProjects, PROJECTS_PAGE, projects, projectUrl, type ProjectMeta } from '@/config/projects'
import { ButtonLink, Reveal, SectionHeading, SpotlightCard } from '@/components/ui/primitives'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Shot } from './Shot'
import { ProjectCard } from './ProjectCard'
import { Tags, useProjectText } from './parts'

/**
 * PROJETOS na página inicial: o projeto principal em destaque (largura total) + os outros destaques em 2×2.
 * Cada card leva aos detalhes técnicos em /projects/#<slug>. A lista e a ordem vêm de src/config/projects.ts.
 */
export function FeaturedProjects() {
  const { t } = useI18n()
  const [flagship, ...rest] = featuredProjects

  return (
    <section id="projects" className="container-page py-20 sm:py-28">
      <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

      {flagship && (
        <Reveal>
          <FlagshipCard project={flagship} />
        </Reveal>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.key} delay={(i % 2) * 0.08} className="h-full">
            <ProjectCard project={p} href={projectUrl(p)} sizes="(min-width: 768px) 560px, 92vw" />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 flex justify-center">
        <ButtonLink href={PROJECTS_PAGE}>
          {t.projects.allProjects} ({projects.length}) <ArrowRight size={16} />
        </ButtonLink>
      </Reveal>
    </section>
  )
}

function FlagshipCard({ project }: { project: ProjectMeta }) {
  const { t } = useI18n()
  const text = useProjectText(project)
  const cover = project.images[0]

  return (
    <SpotlightCard>
      <div className="grid lg:grid-cols-12">
        <div className="relative border-b border-border bg-surface p-4 sm:p-6 lg:col-span-7 lg:flex lg:items-center lg:border-r lg:border-b-0 lg:p-10">
          {/* brilho atrás do print */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 bottom-0 h-2/3 rounded-full opacity-80 blur-2xl"
            style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
          />
          {cover && (
            <Shot
              project={project}
              image={cover}
              zoom={false}
              caption={false}
              sizes="(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 92vw"
              className="relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
            />
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-contrast uppercase">
              {t.projects.flagship}
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">{text.category}</span>
          </div>
          <h3 className="mt-4 text-3xl font-bold text-fg sm:text-4xl">{text.title}</h3>
          <p className="mt-4 text-muted">{text.summary}</p>

          {text.metrics.length > 0 && (
            <ul className="mt-6">
              {text.metrics.slice(0, 3).map((m) => (
                <li key={m.label} className="flex items-baseline gap-4 border-t border-border py-3">
                  <span className="min-w-[6.5rem] font-display text-xl font-bold whitespace-nowrap text-fg">{m.value}</span>
                  <span className="text-sm text-muted">{m.label}</span>
                </li>
              ))}
            </ul>
          )}

          <Tags items={project.stack.slice(0, 6)} className="mt-6" />

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            <ButtonLink href={projectUrl(project)}>
              {t.projects.details} <ArrowRight size={16} />
            </ButtonLink>
            {project.repo && (
              <ButtonLink href={project.repo} variant="ghost" external>
                <GitHubIcon size={16} /> {t.projects.viewCode}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}

