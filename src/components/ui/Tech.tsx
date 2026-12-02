import { useI18n } from '@/i18n/I18nProvider'
import { stackId, tech, type StackItem, type TechId, type TranslatedTechId } from '@/config/tech'

/**
 * Ícones e chips de tecnologia. Tudo sai do catálogo em src/config/tech.ts.
 * Os ícones são monocromáticos (`currentColor`): a cor vem do token aplicado no pai.
 */

/** Nome visível de um item de stack (rótulo próprio > catálogo > tradução). */
export function useTechLabel() {
  const { t } = useI18n()
  return (item: StackItem) => {
    if (typeof item !== 'string') return item[1]
    const def: { label?: string } = tech[item]
    return def.label ?? t.tech[item as TranslatedTechId]
  }
}

export function TechIcon({ id, size = 14, className = '' }: { id: TechId; size?: number; className?: string }) {
  const { icon } = tech[id]
  if ('si' in icon) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={`shrink-0 ${className}`}>
        <path d={icon.si.path} />
      </svg>
    )
  }
  const Icon = icon.lucide
  return <Icon size={size} strokeWidth={2} aria-hidden className={`shrink-0 ${className}`} />
}

/**
 * Lista de tecnologias em chips com ícone.
 * - `tag`: compacto, em tom primário (cards e estudos de caso dos projetos);
 * - `chip`: com borda, em tom neutro (habilidades e experiências).
 */
export function TechList({
  items,
  variant = 'chip',
  className = '',
}: {
  items: readonly StackItem[]
  variant?: 'chip' | 'tag'
  className?: string
}) {
  const label = useTechLabel()
  const chip =
    variant === 'tag'
      ? 'gap-1.5 bg-primary/10 px-2.5 py-1 text-[11px] text-primary'
      : 'gap-2 border border-border bg-surface px-3 py-1.5 text-xs text-muted'
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => {
        const id = stackId(item)
        return (
          <li key={id} className={`inline-flex items-center rounded-full font-mono ${chip}`}>
            <TechIcon id={id} size={variant === 'tag' ? 12 : 14} className={variant === 'chip' ? 'text-primary' : ''} />
            {label(item)}
          </li>
        )
      })}
    </ul>
  )
}
