import { useI18n } from '@/i18n/I18nProvider'
import { imageSources, type ProjectMeta } from '@/config/projects'
import type { ProjectText } from '@/i18n/locales/work.en'
import { CryptoChart } from './CryptoChart'
import { useImageText } from './Shot'

/** Textos do projeto no idioma atual. */
export function useProjectText(project: ProjectMeta): ProjectText {
  const { t } = useI18n()
  return t.work[project.key] as ProjectText
}

/** Etiquetas de tecnologia (nomes técnicos não se traduzem). */
export function Tags({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tag) => (
        <li key={tag} className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
          {tag}
        </li>
      ))}
    </ul>
  )
}

/**
 * Visual do card: o gráfico ao vivo, os prints de celular lado a lado, o print principal
 * ou, sem print, uma capa com as etapas da arquitetura.
 */
export function CardVisual({ project, sizes }: { project: ProjectMeta; sizes: string }) {
  if (project.visual === 'chart') return <CryptoChart mini />
  const first = project.images[0]
  if (first?.kind === 'phone') return <PhonesCover project={project} />
  if (first) return <Cover project={project} sizes={sizes} />
  return <FlowCover project={project} />
}

/** Até três celulares lado a lado, "saindo" da borda de baixo; o do meio um pouco mais alto. */
function PhonesCover({ project }: { project: ProjectMeta }) {
  const phones = project.images.filter((i) => i.kind === 'phone').slice(0, 3)
  return (
    <div className="absolute inset-0 flex items-start justify-center gap-[4%] px-[6%] pt-[9%]">
      {phones.map((image, i) => (
        <PhoneThumb key={image.id} project={project} image={image} raised={i === 1} />
      ))}
    </div>
  )
}

function PhoneThumb({ project, image, raised }: { project: ProjectMeta; image: ProjectMeta['images'][number]; raised: boolean }) {
  const text = useImageText(project, image)
  const { src, srcSet } = imageSources(image)
  return (
    <div
      className={`w-[27%] shrink-0 rounded-t-[1.1rem] border border-b-0 border-border bg-elevated p-1 pb-0 shadow-[0_18px_40px_-20px_var(--glow)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        raised ? '-translate-y-[6%] group-hover:-translate-y-[9%]' : 'group-hover:-translate-y-[3%]'
      }`}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 1024px) 110px, 26vw"
        width={image.w}
        height={image.h}
        alt={text.alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-t-[0.85rem]"
      />
    </div>
  )
}

function Cover({ project, sizes }: { project: ProjectMeta; sizes: string }) {
  const cover = project.images[0]
  const text = useImageText(project, cover)
  const { src, srcSet } = imageSources(cover)
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={cover.w}
      height={cover.h}
      alt={text.alt}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
    />
  )
}

/** Capa sem print: o nome em contorno ao fundo e as etapas da arquitetura como uma linha de estações. */
function FlowCover({ project }: { project: ProjectMeta }) {
  const text = useProjectText(project)
  const steps = text.flow.slice(0, 5)
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div
        className="absolute -right-10 -bottom-16 size-64 rounded-full opacity-90 blur-2xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />
      <span className="text-outline absolute right-5 bottom-3 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-extrabold whitespace-nowrap">
        {text.title}
      </span>
      {/* começa abaixo do selo com o número do projeto (canto superior esquerdo) */}
      <ol className="absolute inset-x-5 top-12 flex flex-col gap-2.5 sm:inset-x-6 sm:top-14">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex items-center gap-3 font-mono text-[11px] text-muted">
            {i < steps.length - 1 && <span className="absolute top-4 left-[7px] h-2.5 w-px bg-primary/40" />}
            <span className="grid size-[15px] shrink-0 place-items-center rounded-full border border-primary/60 bg-bg">
              <span className="size-[5px] rounded-full bg-primary" />
            </span>
            <span className="truncate">{s.title}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
