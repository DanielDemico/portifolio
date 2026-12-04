import type { Dictionary } from './en'
import { workPt } from './work.pt'

/** Dicionário em PORTUGUÊS — mesmo formato do en.ts. */
export const pt: Dictionary = {
  meta: {
    title: 'Portfólio',
    description: 'Portfólio de desenvolvedor',
  },
  intro: {
    loading: 'Carregando',
  },
  nav: {
    about: 'Sobre',
    skills: 'Habilidades',
    projects: 'Projetos',
    experience: 'Experiência',
    contact: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    home: 'Voltar ao topo',
    homePage: 'Página inicial',
  },
  controls: {
    theme: 'Tema',
    toLight: 'Mudar para modo claro',
    toDark: 'Mudar para modo escuro',
    language: 'Idioma',
    toPt: 'Mudar para português',
    toEn: 'Switch to English',
  },
  hero: {
    role: 'Desenvolvedor Backend, se especializando em DevOps e Segurança',
    tagline: 'Estruturação de ambientes conteinerizados em nuvem (GCP e AWS), configuração de camadas de borda e desenvolvimento de automações e testes ponta a ponta para manter aplicações seguras, enxutas e resilientes em produção.',
    ctaPrimary: 'Ver projetos',
    location: 'Tupã - Brasil',
  },
  about: {
    eyebrow: '01 — Sobre',
    title: 'Perfil profissional',
    paragraphs: [
      'Profissional de tecnologia formado em Big Data no Agronegócio pela FATEC Shunji Nishimura, com foco em DevOps, infraestrutura em nuvem e segurança de aplicações. A formação combina engenharia de software, automação e pesquisa aplicada: como aluno voluntário de iniciação científica no Projeto SB100 (FAPESP), atuou no desenvolvimento de arquiteturas RAG com controle de alucinação em LLMs, experiência que consolidou o rigor em validação empírica e confiabilidade de sistemas. Na área de Inteligência de Mercado da Jacto Portáteis, desenvolveu automações e pipelines de extração de dados em Python voltados para ganho de escala e eliminação de gargalos operacionais.',
      'Na Sinalterra, como cofundador e desenvolvedor, atua na conteinerização, na operação em produção e na evolução da infraestrutura em nuvem da plataforma, da arquitetura inicial na AWS (EC2, RDS, Docker, Nginx, Celery e RabbitMQ) à migração para o Google Cloud Platform (Cloud Run, Cloud SQL, Cloud Storage e Artifact Registry). É responsável pela camada de borda e segurança com Cloudflare (proxy reverso, CDN e terminação SSL) e pelas suítes automatizadas de testes unitários e de integração ponta a ponta que validam pipelines geoespaciais com dados reais. Stack do dia a dia: Linux, Docker, Python, C# (.NET), PostgreSQL e Flyway, conectando desenvolvimento, automação e operação segura.',
    ],
  },
  skills: {
    eyebrow: '02 — Habilidades',
    title: 'Ferramentas e tecnologias',
    subtitle: 'Tecnologias usadas no trabalho e nos projetos abaixo, agrupadas por área.',
    groups: {
      devops: 'DevOps & Cloud',
      backend: 'Backend & APIs',
      security: 'Segurança & Qualidade',
      data: 'Dados & Bancos',
      ai: 'IA & Visão Computacional',
      frontend: 'Frontend',
    },
  },
  projects: {
    eyebrow: '03 — Projetos',
    title: 'Trabalhos selecionados',
    subtitle:
      'Sistemas projetados, construídos e colocados em produção: da visão computacional em tempo real à infraestrutura onde este site roda.',
    flagship: 'Projeto principal',
    details: 'Detalhes técnicos',
    viewCode: 'Código-fonte',
    allProjects: 'Todos os projetos, em detalhes técnicos',
  },
  projectsPage: {
    meta: {
      title: 'Projetos · Portfólio',
      description: 'Estudos de caso técnicos: o que cada projeto faz, como foi construído e as decisões por trás dele.',
    },
    eyebrow: 'Projetos — notas técnicas',
    title: 'Por dentro',
    intro:
      'Escolha um projeto para ver o que ele faz, como foi construído e as decisões por trás dele. Os prints foram tirados rodando cada um.',
    count: 'projetos',
    gridTitle: 'Todos os projetos',
    labels: {
      year: 'Ano',
      role: 'Atuação',
      status: 'Situação',
      stack: 'Stack',
      overview: 'Visão geral',
      architecture: 'Arquitetura',
      decisions: 'Decisões técnicas',
      numbers: 'Em números',
      screens: 'Telas',
      lessons: 'Aprendizados',
      code: 'Código-fonte',
      privateRepo: 'Repositório privado',
      allProjects: 'Todos os projetos',
      previous: 'Anterior',
      next: 'Próximo',
      position: '{n} de {total}',
      enlarge: 'Ampliar imagem',
      close: 'Fechar',
    },
    chart: {
      title: 'Backtest com dados reais',
      price: 'Fechamento BTC-BRL',
      ema200: 'EMA 200',
      buy: 'Compra',
      sell: 'Venda (+20%)',
      open: 'Posição aberta',
      unit: 'R$ mil',
      value: 'R$ {v} mil',
      source: 'Fonte: API pública do Mercado Bitcoin · candles de 15 minutos',
      aria: 'Gráfico de linha do preço do bitcoin em reais de dezembro de 2023 a dezembro de 2026, com 5 compras e 4 vendas marcadas. A última posição segue aberta abaixo do preço de entrada.',
    },
    end: {
      title: 'Quer conversar sobre algum deles?',
      body: 'Código, decisões técnicas e pontos de melhoria de cada projeto podem ser apresentados em detalhe.',
      home: 'Voltar ao início',
    },
  },
  work: workPt,
  experience: {
    eyebrow: '04 — Experiência',
    title: 'Trajetória profissional',
    items: {
      sinalterra: {
        period: '2025 — Atual',
        role: 'Desenvolvedor',
        company: 'Sinalterra',
        description:
          'Conteinerização, operação em produção e evolução da infraestrutura em nuvem da plataforma: da arquitetura inicial na AWS (EC2, RDS, Docker, Nginx, Celery e RabbitMQ) à migração para o Google Cloud (Cloud Run, Cloud SQL, Cloud Storage e Artifact Registry). Configuração da camada de borda e segurança com Cloudflare (proxy reverso, CDN e terminação SSL) e desenvolvimento de suítes de testes unitários e de integração ponta a ponta que validam pipelines geoespaciais com dados reais.',
      },
      jacto: {
        period: '2024 — 2025',
        role: 'Estagiário em Inteligência de Mercado',
        company: 'Jacto Portáteis',
        description:
          'Automações e pipelines de extração de dados em Python para a área de Inteligência de Mercado, com foco em ganhar escala e eliminar gargalos operacionais.',
      },
    },
  },
  contact: {
    eyebrow: '05 — Contato',
    title: 'Tem um projeto em mente?',
    body: 'Problemas que tiram o sono merecem soluções elegantes, que simplesmente funcionam. Será um prazer ajudar a transformar essa dor de cabeça em resultado. Entre em contato pelo WhatsApp.',
    cta: 'Chamar no WhatsApp',
    whatsappMessage: 'Olá! Vi seu portfólio e gostaria de conversar.',
  },
  tech: {
    e2e: 'Testes unitários e E2E',
    reverseProxy: 'Proxy reverso & SSL',
    edgeCdn: 'CDN & DNS na borda',
    acid: 'Transações ACID',
  },
  footer: {
    rights: 'Todos os direitos reservados.',
  },
}
