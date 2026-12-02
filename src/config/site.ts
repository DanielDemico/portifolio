/**
 * Dados pessoais e links do portfólio.
 * Textos traduzíveis ficam em src/i18n/locales — aqui só o que NÃO muda com o idioma.
 */
export const site = {
  name: 'Daniel Demico', // TODO: confirmar nome de exibição
  initials: 'DD',
  email: 'ddemico3@gmail.com',
  /** WhatsApp no formato internacional, só dígitos (55 + DDD + número). */
  whatsapp: '5514981052534',
  socials: {
    github: 'https://github.com/DanielDemico',
    linkedin: 'https://www.linkedin.com/in/danielcezarchiaveri/',
  },
  /** Duração total aproximada da intro (ms). Ajuste aqui. */
  introDurationMs: 3200,
} as const

/** Link do WhatsApp (wa.me), com mensagem inicial opcional já preenchida. */
export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

/** Seções do site, na ordem do menu. `id` = âncora e chave de tradução em nav.* */
export const sections = ['about', 'skills', 'projects', 'experience', 'contact'] as const
export type SectionId = (typeof sections)[number]
