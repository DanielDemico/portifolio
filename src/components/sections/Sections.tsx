import { useI18n } from '@/i18n/I18nProvider'
import { site, whatsappUrl } from '@/config/site'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { skillGroups } from '@/config/skills'
import { experience } from '@/config/experience'
import { ButtonLink, Reveal, SectionHeading, SpotlightCard } from '@/components/ui/primitives'
import { TechIcon, TechList, useTechLabel } from '@/components/ui/Tech'

/*
 * PLACEHOLDERS das seções do portfólio. Todo texto vem de src/i18n/locales.
 * Cada seção será refinada aos poucos — mantenha os ids (âncoras do menu).
 */

/* ---------------------------------- Marquee ---------------------------------- */
export function Marquee() {
  const label = useTechLabel()
  const ids = skillGroups.flatMap((g) => g.items)
  const row = [...ids, ...ids]

  return (
    <div aria-hidden className="relative overflow-hidden border-y border-border bg-surface py-5">
      {/* animate-marquee: keyframes em CSS (global.css), roda no compositor.
          A duração cresce com a lista, para a velocidade não mudar quando entram tecnologias. */}
      <div
        className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-bold text-subtle sm:text-3xl"
        style={{ animationDuration: `${ids.length * 2.5}s` }}
      >
        {row.map((id, i) => (
          <span key={i} className="flex items-center gap-3">
            <TechIcon id={id} size={26} className="text-primary" />
            {label(id)}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ----------------------------------- About ----------------------------------- */
export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="container-page py-20 sm:py-28">
      <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
      <div className="flex max-w-3xl flex-col gap-5">
        {t.about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <p className="text-base text-muted sm:text-lg">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------- Skills ---------------------------------- */
export function Skills() {
  const { t } = useI18n()
  return (
    <section id="skills" className="container-page py-20 sm:py-28">
      <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.key} delay={i * 0.08}>
            <SpotlightCard className="h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold text-fg">{t.skills.groups[g.key]}</h3>
              <TechList items={g.items} className="mt-5" />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------- Projects --------------------------------- */
// A seção de projetos da home virou src/components/projects/FeaturedProjects.tsx
// (destaques) e a página /projects/ (detalhes técnicos).

/* --------------------------------- Experience -------------------------------- */
export function Experience() {
  const { t } = useI18n()
  return (
    <section id="experience" className="container-page py-20 sm:py-28">
      <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} />
      <ol className="relative ml-2 border-l border-border sm:ml-4">
        {experience.map(({ key, stack }, i) => {
          const e = t.experience.items[key]
          return (
            <li key={key} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <Reveal delay={i * 0.08}>
                <span className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-bg bg-primary ring-4 ring-primary/15" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{e.period}</p>
                <h3 className="mt-2 text-xl font-bold text-fg sm:text-2xl">
                  {e.role} <span className="text-muted">· {e.company}</span>
                </h3>
                <p className="mt-3 max-w-2xl text-muted">{e.description}</p>
                <TechList items={stack} className="mt-5 max-w-2xl" />
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/* ---------------------------------- Contact ---------------------------------- */
export function Contact() {
  const { t } = useI18n()
  return (
    <section id="contact" className="container-page py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-purple-deep px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand-purple opacity-60 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-brand-purple-light opacity-30 blur-3xl" />
          <div className="relative">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-brand-accent">{t.contact.eyebrow}</p>
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-brand-offwhite sm:text-5xl">{t.contact.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-[#C4B5FD]">{t.contact.body}</p>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={whatsappUrl(t.contact.whatsappMessage)} external>
                <WhatsAppIcon size={18} /> {t.contact.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ----------------------------------- Footer ---------------------------------- */
export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-subtle sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </p>
        <div className="flex items-center gap-5">
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="hover:text-primary">
            GitHub
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
