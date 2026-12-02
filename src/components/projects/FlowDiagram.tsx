import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Arquitetura como uma "linha de metrô": cada etapa é uma estação numerada, ligada à seguinte.
 * Celular e tablet: estações empilhadas, conectores verticais. lg+: uma linha só (até 6 etapas cabem bem).
 * Os conectores acendem em sequência ao entrar na tela (só transform: scaleX/scaleY).
 */
export function FlowDiagram({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="grid gap-y-7 lg:auto-cols-fr lg:grid-flow-col lg:gap-x-6">
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        const lit = {
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.5, ease: EASE, delay: 0.35 + i * 0.14 },
        }
        return (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.14 }}
            className="relative pl-11 lg:pt-11 lg:pl-0"
          >
            {!last && (
              <>
                {/* conector até a próxima estação: vertical (atravessa o gap de 1.75rem) / horizontal (gap de 1.5rem) */}
                <span
                  aria-hidden
                  className="absolute top-7 -bottom-7 left-[13px] w-px bg-border lg:top-[13px] lg:-right-6 lg:bottom-auto lg:left-7 lg:h-px lg:w-auto"
                />
                <motion.span
                  aria-hidden
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  {...lit}
                  className="absolute top-7 -bottom-7 left-[13px] w-px origin-top bg-primary lg:hidden"
                />
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  {...lit}
                  className="absolute top-[13px] -right-6 left-7 hidden h-px origin-left bg-primary lg:block"
                />
              </>
            )}
            <span
              aria-hidden
              className="absolute top-0 left-0 grid size-7 place-items-center rounded-full border border-primary/50 bg-bg font-mono text-[10px] font-medium text-primary"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="font-display text-base leading-snug font-semibold text-fg">{s.title}</p>
            <p className="mt-1.5 text-sm text-muted">{s.detail}</p>
          </motion.li>
        )
      })}
    </ol>
  )
}
