import { mount } from '@/lib/mount'
import type { MetaSelector } from '@/i18n/I18nProvider'
import { ProjectsPage } from '@/components/projects/ProjectsPage'

// Página de projetos (projects/index.html → /projects/). Título e descrição próprios.
const meta: MetaSelector = (t) => t.projectsPage.meta

mount(<ProjectsPage />, meta)
