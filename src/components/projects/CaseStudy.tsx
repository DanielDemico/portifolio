import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import type { ProjectMeta } from '@/config/projects'
import { Reveal, SpotlightCard } from '@/components/ui/primitives'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { CryptoChart } from './CryptoChart'
import { FlowDiagram } from './FlowDiagram'
import { Shot } from './Shot'
import { Tags, useProjectText } from './parts'

/**
 * ESTUDO DE CASO: a visão de UM projeto na página /projects/ (aberta pela grade, em /projects/#<slug>).
 * Ordem: cabeçalho → visual principal → visão geral + stack → arquitetura → decisões → números → telas → aprendizados.
 * Projeto sem print usa a arquitetura como visual principal. A navegação (voltar, anterior, próximo) fica em ProjectsPage.
 */
export function CaseStudy({ project, index }: { project: ProjectMeta; index: number }) {
  const { t } = useI18n()
  const L = t.projectsPage.labels
  const text = useProjectText(project)
  const n = String(index + 1).padStart(2, '0')

  const screens = project.images.filter((i) => i.kind === 'screen')
  const portraits = project.images.filter((i) => i.kind === 'portrait')
  const phones = project.images.filter((i) => i.kind === 'phone')
  const figures = project.images.filter((i) => i.kind === 'figure')
  const [hero, ...moreScreens] = screens
  const gallery = [...moreScreens, ...figures]
  const hasVisual = project.visual === 'chart' || Boolean(hero) || phones.length > 0

  return (
    <article aria-labelledby={`${project.slug}-title`}>
      {/* ---------- cabeçalho ---------- */}
      <Reveal>
        <header className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <span
            aria-hidden
            className="text-outline pointer-events-none absolute -top-8 right-0 hidden font-display text-[clamp(7rem,16vw,13rem)] leading-none font-extrabold select-none sm:block"
          >
            {n}
          </span>
          <div className="relative lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.22em] text-primary uppercase">
              {n} — {text.category}
            </p>
            {/* mínimo de 2rem: "WorkoutOrganizer" (16 letras) precisa caber em 360 px.
                tabIndex -1: ao abrir o projeto, o foco vem para cá (leitores de tela anunciam o título) */}
            <h1
              id={`${project.slug}-title`}
              tabIndex={-1}
              className="mt-3 text-[clamp(2rem,6vw,4rem)] leading-[1.05] font-bold text-fg focus:outline-none"
            >
              {text.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{text.summary}</p>
          </div>
          <div className="relative flex flex-col gap-5 text-sm lg:col-span-4">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-1">
              <Meta label={L.year} value={project.year} />
              <Meta label={L.status} value={text.status} />
              <Meta label={L.role} value={text.role} className="col-span-2 lg:col-span-1" />
            </dl>
            <div>
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 font-semibold text-fg transition-colors hover:border-primary hover:text-primary"
                >
                  <GitHubIcon size={16} /> {L.code}
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 text-subtle">
                  <Lock size={15} /> {L.privateRepo}
                </span>
              )}
            </div>
          </div>
        </header>
      </Reveal>

      {/* ---------- visual principal ---------- */}
      {hasVisual && (
        <Reveal className="mt-10 sm:mt-14">
          {project.visual === 'chart' ? (
            <div className="rounded-3xl border border-border bg-elevated p-4 sm:p-8">
              <p className="mb-6 font-mono text-xs tracking-[0.22em] text-subtle uppercase">{t.projectsPage.chart.title}</p>
              <CryptoChart />
            </div>
          ) : hero ? (
            <Shot project={project} image={hero} priority sizes="(min-width: 1280px) 1152px, 94vw" />
          ) : (
            <div className="mx-auto grid max-w-4xl grid-cols-3 items-start gap-3 sm:gap-8">
              {phones.map((img) => (
                <Shot key={img.id} project={project} image={img} sizes="(min-width: 1024px) 280px, 31vw" />
              ))}
            </div>
          )}
        </Reveal>
      )}

      {portraits.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:mt-8 sm:grid-cols-4 sm:gap-6">
          {portraits.map((img, i) => (
            <Reveal key={img.id} delay={i * 0.06}>
              <Shot project={project} image={img} sizes="(min-width: 1280px) 270px, (min-width: 640px) 23vw, 46vw" />
            </Reveal>
          ))}
        </div>
      )}

      {/* sem print: a arquitetura vira o visual principal */}
      {!hasVisual && (
        <Reveal className="mt-10 sm:mt-14">
          <div className="rounded-3xl border border-border bg-elevated p-6 sm:p-10">
            <SectionTitle>{L.architecture}</SectionTitle>
            <FlowDiagram steps={text.flow} />
          </div>
        </Reveal>
      )}

      {/* ---------- visão geral + stack ---------- */}
      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
        <Section title={L.overview} className="lg:col-span-7">
          <div className="flex flex-col gap-5">
            {text.overview.map((p, i) => (
              <p key={i} className="text-base text-muted sm:text-lg">
                {p}
              </p>
            ))}
          </div>
        </Section>
        <Section title={L.stack} className="lg:col-span-5">
          <Tags items={project.stack} />
        </Section>
      </div>

      {hasVisual && (
        <Section title={L.architecture} className="mt-14 lg:mt-20">
          <FlowDiagram steps={text.flow} />
        </Section>
      )}

      {/* ---------- decisões técnicas ---------- */}
      <Section title={L.decisions} className="mt-14 lg:mt-20">
        <div className="grid gap-5 md:grid-cols-2">
          {text.highlights.map((h, i) => (
            <Reveal
              key={h.title}
              delay={(i % 2) * 0.08}
              // número ímpar de cards: o último ocupa a linha inteira em vez de ficar sozinho
              className={`h-full ${text.highlights.length % 2 === 1 && i === text.highlights.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-lg font-semibold text-fg">{h.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{h.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- números ---------- */}
      {text.metrics.length > 0 && (
        <Section title={L.numbers} className="mt-14 lg:mt-20">
          <Reveal>
            <ul
              className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border ${
                text.metrics.length >= 4 ? 'lg:grid-cols-4' : text.metrics.length === 3 ? 'lg:grid-cols-3' : ''
              }`}
            >
              {text.metrics.map((m, i) => (
                <li
                  key={m.label}
                  className={`bg-elevated p-5 sm:p-6 ${text.metrics.length % 2 === 1 && i === text.metrics.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}
                >
                  <p className="font-display text-2xl font-bold text-fg sm:text-3xl">{m.value}</p>
                  <p className="mt-2 text-sm text-muted">{m.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          {text.metricsNote && <p className="mt-4 max-w-3xl text-sm text-subtle">{text.metricsNote}</p>}
        </Section>
      )}

      {/* ---------- telas ---------- */}
      {gallery.length > 0 && (
        <Section title={L.screens} className="mt-14 lg:mt-20">
          <div className="grid items-start gap-8 md:grid-cols-2">
            {gallery.map((img, i) => {
              const wide = gallery.length % 2 === 1 && i === 0
              return (
                <Reveal key={img.id} delay={(i % 2) * 0.06} className={wide ? 'md:col-span-2' : ''}>
                  <Shot
                    project={project}
                    image={img}
                    sizes={wide ? '(min-width: 1280px) 1152px, 94vw' : '(min-width: 1280px) 560px, (min-width: 768px) 46vw, 94vw'}
                  />
                </Reveal>
              )
            })}
          </div>
        </Section>
      )}

      {/* ---------- aprendizados ---------- */}
      <Section title={L.lessons} className="mt-14 lg:mt-20">
        <ul className="grid gap-4 md:grid-cols-2">
          {text.lessons.map((l) => (
            <li key={l} className="flex gap-4 rounded-2xl border border-border bg-surface/60 p-5 sm:p-6">
              <span aria-hidden className="font-mono text-primary">
                →
              </span>
              <p className="text-fg">{l}</p>
            </li>
          ))}
        </ul>
      </Section>

    </article>
  )
}

function Meta({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">{label}</dt>
      <dd className="mt-1 text-fg">{value}</dd>
    </div>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-mono text-xs font-normal tracking-[0.22em] text-subtle uppercase">
      <span aria-hidden className="h-px w-8 bg-primary" />
      {children}
    </h2>
  )
}

function Section({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <SectionTitle>{title}</SectionTitle>
      {children}
    </section>
  )
}
