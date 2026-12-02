import { motion, useInView, useReducedMotion } from 'motion/react'
import { useId, useMemo, useRef } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import backtest from '@/data/crypto-backtest.json'

/**
 * Gráfico do backtest do Vidente Cripto, desenhado com os dados reais da execução
 * (src/data/crypto-backtest.json: fechamento a cada ~3 dias, em R$ mil, e as operações).
 * Cores só dos tokens, então acompanha o tema. `mini`: versão sem rótulos para o card da home.
 *
 * O SVG estica (preserveAspectRatio="none") e os traços não engrossam (non-scaling-stroke);
 * marcadores e rótulos são HTML posicionados em %, para não deformarem.
 */

const W = 1000
const H = 400
const TOP = 16
const BOTTOM = 34
const Y_MIN = 150
const Y_MAX = 700
const TICKS = [200, 300, 400, 500, 600]
const YEARS = [2024, 2025, 2026]
const DRAW = 1.6 // segundos para "desenhar" a linha

const x = (i: number) => (i / (backtest.close.length - 1)) * W
const y = (v: number) => TOP + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * (H - TOP - BOTTOM)
const pct = (v: number, total: number) => `${(v / total) * 100}%`

function path(values: number[]) {
  return values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')
}

export function CryptoChart({ mini = false }: { mini?: boolean }) {
  const { t, lang } = useI18n()
  const c = t.projectsPage.chart
  const reduce = useReducedMotion()
  const gradientId = useId()

  const { price, area, ema, yearMarks } = useMemo(() => {
    const price = path(backtest.close)
    const base = (H - BOTTOM).toFixed(1)
    const area = `${price}L${W},${base}L0,${base}Z`
    const ema = path(backtest.ema200)
    const span = backtest.end - backtest.start
    const yearMarks = YEARS.map((yr) => ({
      yr,
      at: ((Date.UTC(yr, 0, 1) / 1000 - backtest.start) / span) * W,
    })).filter((m) => m.at > 0 && m.at < W)
    return { price, area, ema, yearMarks }
  }, [])

  const lastBuy = backtest.buys[backtest.buys.length - 1]
  const fmt = new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US')
  const money = (v: number) => c.value.replace('{v}', fmt.format(v))

  // A linha "desenha" da esquerda para a direita e os marcadores aparecem quando ela passa por eles.
  // O gatilho é o contêiner (sem recorte): o IntersectionObserver considera o clip-path do próprio
  // elemento, e um elemento recortado em inset(0 100% 0 0) tem área zero e nunca "entraria" na tela.
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { once: true, margin: '-60px' })
  const reveal = reduce
    ? {}
    : {
        initial: { clipPath: 'inset(0 100% 0 0)' },
        animate: inView ? { clipPath: 'inset(0 0% 0 0)' } : undefined,
        transition: { duration: DRAW, ease: [0.65, 0, 0.35, 1] as const },
      }
  const pop = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.4 },
          animate: inView ? { opacity: 1, scale: 1 } : undefined,
          transition: { duration: 0.4, delay: (x(i) / W) * DRAW + 0.1 },
        }

  const markerSize = mini ? 'size-2' : 'size-3'

  return (
    <figure className={mini ? 'absolute inset-0 p-4 sm:p-5' : ''}>
      <div
        ref={box}
        role="img"
        aria-label={c.aria}
        className={`relative ${mini ? 'size-full' : 'aspect-[4/3] sm:aspect-[2/1] lg:aspect-[5/2]'}`}
      >
        <motion.div {...reveal} aria-hidden className="absolute inset-0">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="size-full overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: 'var(--primary)', stopOpacity: 0.28 }} />
                <stop offset="100%" style={{ stopColor: 'var(--primary)', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            {!mini &&
              TICKS.map((v) => (
                <line
                  key={v}
                  x1={0}
                  x2={W}
                  y1={y(v)}
                  y2={y(v)}
                  style={{ stroke: 'var(--border)' }}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            {!mini &&
              yearMarks.map((m) => (
                <line
                  key={m.yr}
                  x1={m.at}
                  x2={m.at}
                  y1={TOP}
                  y2={H - BOTTOM}
                  style={{ stroke: 'var(--border)' }}
                  strokeDasharray="2 4"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            <path d={area} fill={`url(#${gradientId})`} />
            <path
              d={ema}
              fill="none"
              style={{ stroke: 'var(--text-subtle)' }}
              strokeWidth={1.25}
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={price}
              fill="none"
              style={{ stroke: 'var(--primary)' }}
              strokeWidth={mini ? 1.75 : 2}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* posição aberta: preço de entrada levado até o fim, acima do preço atual */}
            <line
              x1={x(lastBuy.i)}
              x2={W}
              y1={y(lastBuy.price)}
              y2={y(lastBuy.price)}
              style={{ stroke: 'var(--primary-strong)' }}
              strokeDasharray="3 4"
              strokeWidth={1.25}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.div>

        {/* rótulos (HTML, não deformam) */}
        {!mini && (
          <div aria-hidden className="pointer-events-none absolute inset-0 font-mono text-[10px] text-subtle sm:text-[11px]">
            {TICKS.map((v) => (
              <span key={v} className="absolute left-0 -translate-y-full pb-0.5" style={{ top: pct(y(v), H) }}>
                {v}
              </span>
            ))}
            <span className="absolute top-0 right-0">{c.unit}</span>
            {yearMarks.map((m) => (
              <span key={m.yr} className="absolute bottom-0 -translate-x-1/2" style={{ left: pct(m.at, W) }}>
                {m.yr}
              </span>
            ))}
          </div>
        )}

        {/* operações */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {backtest.buys.map((b, k) => {
            const open = k === backtest.buys.length - 1
            return (
              <motion.span
                key={`b${k}`}
                {...pop(b.i)}
                title={`${open ? c.open : c.buy}: ${money(b.price)}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${markerSize} ${
                  open ? 'border-primary-strong bg-bg ring-4 ring-primary/20' : 'border-accent-contrast bg-accent'
                }`}
                style={{ left: pct(x(b.i), W), top: pct(y(b.price), H) }}
              />
            )
          })}
          {backtest.sells.map((s, k) => (
            <motion.span
              key={`s${k}`}
              {...pop(s.i)}
              title={`${c.sell}: ${money(s.price)}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-primary-strong bg-elevated ${markerSize}`}
              style={{ left: pct(x(s.i), W), top: pct(y(s.price), H) }}
            />
          ))}
          {!mini && (
            <motion.span
              {...pop(lastBuy.i + 8)}
              className="absolute -translate-y-[160%] rounded-full border border-border bg-elevated px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-fg sm:text-[11px]"
              style={{ left: pct(x(lastBuy.i) + 14, W), top: pct(y(lastBuy.price), H) }}
            >
              {c.open} · {money(lastBuy.price)}
            </motion.span>
          )}
        </div>
      </div>

      {!mini && (
        <figcaption className="mt-5 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-0.5 w-5 rounded bg-primary" />
              {c.price}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="w-5 border-t border-dashed border-subtle" />
              {c.ema200}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-full border-2 border-accent-contrast bg-accent" />
              {c.buy}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-3 rotate-45 border-2 border-primary-strong bg-elevated" />
              {c.sell}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-3 rounded-full border-2 border-primary-strong bg-bg" />
              {c.open}
            </li>
          </ul>
          <span className="font-mono text-xs text-subtle">{c.source}</span>
        </figcaption>
      )}
    </figure>
  )
}
