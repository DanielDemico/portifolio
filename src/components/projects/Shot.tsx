import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { imageSources, type ProjectImage, type ProjectMeta } from '@/config/projects'
import type { ProjectText } from '@/i18n/locales/work.en'

/**
 * Print de projeto com moldura conforme o tipo (janela, figura, quadro vertical, celular).
 * `zoom`: vira botão que abre a imagem grande num <dialog> (lightbox). Nos cards da home fica desligado.
 */

type ShotProps = {
  project: ProjectMeta
  image: ProjectImage
  /** atributo sizes do <img> (quanto a imagem ocupa na tela) */
  sizes: string
  /** primeira dobra: carrega já, sem lazy */
  priority?: boolean
  zoom?: boolean
  caption?: boolean
  className?: string
}

export function useImageText(project: ProjectMeta, image: ProjectImage) {
  const { t } = useI18n()
  const text = t.work[project.key] as ProjectText
  return text.images[image.id] ?? { alt: '', caption: '' }
}

const FRAME: Record<ProjectImage['kind'], string> = {
  screen: 'overflow-hidden rounded-2xl border border-border bg-elevated shadow-[0_30px_80px_-40px_var(--glow)]',
  figure: 'overflow-hidden rounded-2xl border border-border bg-paper p-2 sm:p-4',
  portrait: 'overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-36px_var(--glow)]',
  phone: 'rounded-[1.6rem] border border-border bg-elevated p-1.5 shadow-[0_24px_60px_-36px_var(--glow)] sm:rounded-[2rem] sm:p-2',
}

export function Shot({ project, image, sizes, priority, zoom = true, caption = true, className = '' }: ShotProps) {
  const { t } = useI18n()
  const text = useImageText(project, image)
  const [open, setOpen] = useState(false)
  const { src, srcSet } = imageSources(image)

  const picture = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={text.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        image.kind === 'phone' ? 'rounded-[1.25rem] sm:rounded-[1.5rem]' : ''
      } ${zoom ? 'group-hover/shot:scale-[1.015]' : ''}`}
    />
  )

  return (
    <figure className={className}>
      <div className={FRAME[image.kind]}>
        {/* barra de janela discreta: identifica o print como tela de um sistema */}
        {image.kind === 'screen' && (
          <div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-border bg-surface px-3 sm:h-7">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
        )}
        {zoom ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t.projectsPage.labels.enlarge}: ${text.alt}`}
            className="group/shot relative block w-full cursor-zoom-in overflow-hidden"
          >
            {picture}
            {/* ícone sempre visível (no toque não há hover), mais forte no hover/foco */}
            <span
              aria-hidden
              className={`absolute grid place-items-center rounded-full border border-border bg-bg/80 text-fg opacity-70 backdrop-blur transition-opacity group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100 ${
                // imagens estreitas (quadros e celulares) ganham um ícone menor no mobile
                image.kind === 'portrait' || image.kind === 'phone'
                  ? 'right-2 bottom-2 size-7 sm:right-3 sm:bottom-3 sm:size-9'
                  : 'right-3 bottom-3 size-9'
              }`}
            >
              <Maximize2 size={14} />
            </span>
          </button>
        ) : (
          picture
        )}
      </div>
      {caption && text.caption && <figcaption className="mt-3 text-sm text-subtle">{text.caption}</figcaption>}
      {open && <Lightbox image={image} alt={text.alt} caption={text.caption} onClose={() => setOpen(false)} />}
    </figure>
  )
}

/** Imagem grande num <dialog> modal nativo: Esc fecha, o foco fica preso dentro, clique no fundo fecha. */
function Lightbox({ image, alt, caption, onClose }: { image: ProjectImage; alt: string; caption: string; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const { src } = imageSources(image)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={alt}
      className="lightbox m-auto max-h-[100dvh] max-w-[100vw] overflow-visible bg-transparent p-4 text-fg sm:p-8"
    >
      <figure className="relative flex flex-col items-center">
        <img
          src={src}
          width={image.w}
          height={image.h}
          alt={alt}
          className={`max-h-[78dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl ${
            image.kind === 'figure' ? 'bg-paper p-2 sm:p-4' : ''
          }`}
        />
        {caption && <figcaption className="mt-4 max-w-2xl text-center text-sm text-brand-offwhite">{caption}</figcaption>}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.projectsPage.labels.close}
          autoFocus
          className="absolute -top-2 -right-2 grid size-11 place-items-center rounded-full border border-border bg-elevated text-fg shadow-lg transition-colors hover:border-primary hover:text-primary sm:-top-4 sm:-right-4"
        >
          <X size={18} />
        </button>
      </figure>
    </dialog>
  )
}
