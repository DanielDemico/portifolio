import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { PROJECTS_PAGE, projects, type ProjectMeta } from '@/config/projects'
import { whatsappUrl } from '@/config/site'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/sections/Sections'
import { ButtonLink, Reveal } from '@/components/ui/primitives'
import { CaseStudy } from './CaseStudy'
import { ProjectCard } from './ProjectCard'
import { useProjectText } from './parts'

const CINE = [0.16, 1, 0.3, 1] as const
const EASE = [0.22, 1, 0.36, 1] as const

/** Linguagens principais somadas dos projetos (nomes técnicos, iguais nos dois idiomas). */
const LANGUAGES = 'Python · Go · C# · TypeScript'

/**
 * PÁGINA DE PROJETOS (/projects/). Duas visões, guiadas pelo hash da URL:
 * - sem hash: o topo e a GRADE com todos os projetos, para escolher um;
 * - #<slug>: o estudo de caso daquele projeto, com voltar, anterior e próximo.
 * Cada troca entra no histórico, então o "voltar" do navegador funciona, e links como
 * /projects/#amencovision (os cards da home) abrem direto no projeto.
 * Entrada própria (src/projects.tsx + projects/index.html); não tem a intro da home.
 */
export function ProjectsPage() {
  const { t } = useI18n()
  const [slug, open] = useProjectRoute()
  const index = slug ? projects.findIndex((p) => p.slug === slug) : -1

  // de onde viemos: ao voltar para a grade, ela rola até o card desse projeto
  const lastSlug = useRef<string | null>(slug)
  // só move o foco depois de uma navegação dentro da página (não na primeira carga)
  const navigated = useRef(false)
  useEffect(() => {
    if (slug) lastSlug.current = slug
  }, [slug])

  const go = useCallback(
    (next: string | null) => {
      navigated.current = true
      open(next)
    },
    [open],
  )

  // título da aba: o do projeto aberto. Fica para o quadro seguinte porque o I18nProvider
  // (componente pai) roda o efeito dele depois e escreveria o título genérico por cima.
  useEffect(() => {
    const project = index >= 0 ? projects[index] : null
    const generic = t.projectsPage.meta.title
    const title = project ? `${t.work[project.key].title} · ${generic}` : generic
    const frame = requestAnimationFrame(() => {
      document.title = title
    })
    return () => cancelAnimationFrame(frame)
  }, [index, t])

  return (
    <>
      <Navbar page="projects" />
      <main>
        <AnimatePresence mode="wait" initial={false}>
          {index >= 0 ? (
            <motion.div
              key={projects[index].slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <ProjectDetail index={index} onOpen={go} focusTitle={navigated.current} />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <ProjectGrid onOpen={go} returnTo={navigated.current ? lastSlug.current : null} />
            </motion.div>
          )}
        </AnimatePresence>
        <EndCta />
      </main>
      <Footer />
    </>
  )
}

/** slug do hash atual, se for de um projeto que existe (hash antigo ou errado = grade). */
function slugFromHash(): string | null {
  const id = decodeURIComponent(window.location.hash.slice(1))
  return projects.some((p) => p.slug === id) ? id : null
}

/** Rota da página: o slug vem do hash; `open(slug | null)` troca a visão e grava no histórico. */
function useProjectRoute() {
  const [slug, setSlug] = useState<string | null>(slugFromHash)

  useEffect(() => {
    // a página cuida da rolagem ao trocar de visão (topo do projeto, card de origem na grade);
    // a restauração automática do navegador agiria depois e deixaria o projeto aberto no meio
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const sync = () => setSlug(slugFromHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.history.scrollRestoration = previous
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const open = useCallback((next: string | null) => {
    const url = next ? `#${next}` : window.location.pathname + window.location.search
    window.history.pushState(null, '', url)
    setSlug(next)
  }, [])

  return [slug, open] as const
}

/** Clique "normal" troca a visão na página; com Ctrl/⌘/Shift/botão do meio, o link segue o padrão do navegador. */
function intercept(e: MouseEvent<HTMLAnchorElement>, action: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  action()
}

/* ------------------------------------ grade ------------------------------------ */

function ProjectGrid({ onOpen, returnTo }: { onOpen: (slug: string) => void; returnTo: string | null }) {
  const { t } = useI18n()

  // voltando de um projeto: a grade reaparece no card de onde a pessoa saiu
  useEffect(() => {
    if (!returnTo) return
    document.getElementById(`card-${returnTo}`)?.scrollIntoView({ behavior: 'instant', block: 'center' })
  }, [returnTo])

  return (
    <>
      <PageHero />
      <section aria-labelledby="grid-title" className="container-page pb-4">
        <h2 id="grid-title" className="sr-only">
          {t.projectsPage.gridTitle}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.key} id={`card-${p.slug}`} className="scroll-mt-24">
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <ProjectCard project={p} index={i} as="h3" href={`#${p.slug}`} onOpen={() => onOpen(p.slug)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function PageHero() {
  const { t } = useI18n()
  const p = t.projectsPage
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } },
    transition: { duration: 1.4, ease: CINE, delay },
  })

  return (
    <header className="relative isolate overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
      <div aria-hidden className="hero-sky absolute inset-0 -z-10" />
      {/* só o grão do filme (a vinheta marcaria a borda de baixo do topo) */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="film-grain absolute -inset-[5%]" />
      </div>
      {/* por último: funde o céu com o fundo da página, sem corte */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-b from-transparent to-bg" />

      <div className="container-page">
        <motion.p {...enter(0.05)} className="font-mono text-xs tracking-[0.3em] text-primary uppercase sm:text-sm">
          {p.eyebrow}
        </motion.p>
        <motion.h1
          {...enter(0.15)}
          className="hero-title mt-5 font-display text-[clamp(3rem,11vw,8.5rem)] leading-[0.92] font-bold tracking-[0.02em] text-fg uppercase"
        >
          {p.title}
        </motion.h1>
        <motion.p {...enter(0.3)} className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">
          {p.intro}
        </motion.p>
        <motion.p
          {...enter(0.45)}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-[0.18em] text-subtle uppercase"
        >
          <span>
            {projects.length} {p.count}
          </span>
          <span>2025 — 2026</span>
          <span>{LANGUAGES}</span>
        </motion.p>
      </div>
    </header>
  )
}

/* ------------------------------------ projeto ------------------------------------ */

function ProjectDetail({
  index,
  onOpen,
  focusTitle,
}: {
  index: number
  onOpen: (slug: string | null) => void
  focusTitle: boolean
}) {
  const { t } = useI18n()
  const L = t.projectsPage.labels
  const project = projects[index]
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const position = L.position.replace('{n}', String(index + 1)).replace('{total}', String(projects.length))

  // projeto novo começa do topo; depois de uma navegação, o foco vai para o título
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (focusTitle) document.getElementById(`${project.slug}-title`)?.focus({ preventScroll: true })
  }, [project.slug, focusTitle])

  return (
    <div className="container-page pt-24 sm:pt-28">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
        <a
          href={PROJECTS_PAGE}
          onClick={(e) => intercept(e, () => onOpen(null))}
          className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" /> {L.allProjects}
        </a>
        <span className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">{position}</span>
      </div>

      <div className="pt-10 sm:pt-14">
        <CaseStudy project={project} index={index} />
      </div>

      {/* grid-cols-1 = minmax(0, 1fr): sem isso a coluna cresce com o texto longo (truncado) e estoura em 360 px */}
      <nav aria-label={`${L.previous} · ${L.next}`} className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2">
        <Sibling project={prev} label={L.previous} dir="prev" onOpen={onOpen} />
        <Sibling project={next} label={L.next} dir="next" onOpen={onOpen} />
      </nav>
    </div>
  )
}

function Sibling({
  project,
  label,
  dir,
  onOpen,
}: {
  project: ProjectMeta
  label: string
  dir: 'prev' | 'next'
  onOpen: (slug: string) => void
}) {
  const text = useProjectText(project)
  const isNext = dir === 'next'
  return (
    <a
      href={`#${project.slug}`}
      onClick={(e) => intercept(e, () => onOpen(project.slug))}
      className={`group flex min-h-20 min-w-0 items-center gap-4 rounded-2xl border border-border bg-elevated px-5 py-4 transition-colors hover:border-primary/50 ${
        isNext ? 'flex-row-reverse text-right' : ''
      }`}
    >
      {isNext ? (
        <ArrowRight size={18} className="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
      ) : (
        <ArrowLeft size={18} className="shrink-0 text-primary transition-transform group-hover:-translate-x-0.5" />
      )}
      <span className="min-w-0">
        <span className="block font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">{label}</span>
        <span className="block truncate font-display text-lg font-semibold text-fg transition-colors group-hover:text-primary">
          {text.title}
        </span>
        <span className="block truncate text-sm text-muted">{text.category}</span>
      </span>
    </a>
  )
}

/* ------------------------------------ contato ------------------------------------ */

function EndCta() {
  const { t } = useI18n()
  const e = t.projectsPage.end
  return (
    <section className="container-page py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/2 size-80 -translate-x-1/2 rounded-full opacity-80 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-fg sm:text-4xl">{e.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{e.body}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href={whatsappUrl(t.contact.whatsappMessage)} external>
                <WhatsAppIcon size={18} /> {t.contact.cta}
              </ButtonLink>
              <ButtonLink href="/" variant="ghost">
                <ArrowLeft size={16} /> {e.home}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
