import type { Dictionary } from './en'

/** Textos dos PROJETOS em português — mesmo formato de work.en.ts. */
export const workPt: Dictionary['work'] = {
  amencovision: {
    title: 'Amencovision',
    category: 'Visão computacional · Tempo real',
    summary:
      'Conta e classifica amendoins numa bandeja de processamento em tempo real, com segmentação YOLO11, rastreamento de objetos e um painel ao vivo que qualquer pessoa na rede pode acompanhar.',
    role: 'Pipeline de visão, rastreamento, backend, painel e implantação',
    status: 'Versão funcional, testada em campo',
    overview: [
      'O amendoim sai da linha misturado: grãos inteiros, ainda com casca, partidos e quebrados. O Amencovision acompanha esse fluxo por uma câmera, segmenta cada amendoim, segue cada um de quadro em quadro e conta uma única vez, quando ele cruza uma linha virtual. A composição do lote fica conhecida enquanto ele ainda está passando.',
      'O modelo é o YOLO11 de segmentação de instâncias, ajustado com um dataset etiquetado no Roboflow, recortado na região de interesse e dividido em blocos 2×2. A parte ao vivo é um servidor Flask que transmite o vídeo em MJPEG e manda máscaras, contagens e saúde por WebSocket para um painel pensado para o operador: filtrar classes, ajustar as máscaras, exportar CSV e JSON.',
    ],
    flow: [
      { title: 'Câmera', detail: 'USB, DroidCam ou RTSP; o ffmpeg republica pelo MediaMTX' },
      { title: 'ROI + YOLO11-seg', detail: 'Recorte da bandeja e inferência em 960 px na GPU' },
      { title: 'Rastreamento', detail: 'IDs estáveis, reidentificação e linha de contagem' },
      { title: 'Processo de medição', detail: 'Codifica JPEG e JSON uma vez por quadro, nunca por espectador' },
      { title: 'Processo web', detail: 'Flask com MJPEG e WebSocket; filas descartam em vez de travar' },
      { title: 'nginx + túnel', detail: 'A única porta para a internet' },
    ],
    highlights: [
      {
        title: 'A medição nunca espera um espectador',
        body: 'A medição e o servidor web dividiam o mesmo processo Python e, portanto, o mesmo GIL. Um teste de carga pelo túnel mostrou o custo: 20 espectadores derrubavam a medição de cerca de 19 para 2 fps. Separar os dois em processos ligados por filas que descartam quando enchem manteve a medição em 16–18 fps com 40 espectadores.',
      },
      {
        title: 'Máscaras viajam como polígonos',
        body: 'Em vez de desenhar as máscaras dentro do JPEG, o servidor manda polígonos normalizados. O tráfego cai para poucos KB, a borda fica nítida e o operador liga e desliga classes, cores e opacidade sem mexer no backend. O navegador segura cada quadro por um atraso curto e desenha as caixas interpoladas entre as duas amostras vizinhas.',
      },
      {
        title: 'Limiares que acompanham a câmera',
        body: 'Os limiares do rastreamento foram medidos num recorte de 3.026 px de altura de um vídeo 4K. O servidor os reescala pela altura da ROI no primeiro quadro, para que uma câmera de 640 px não cole amendoins vizinhos numa única travessia.',
      },
      {
        title: 'Uma stack que só abre o necessário',
        body: 'Docker Compose com MediaMTX (RTSP preso ao loopback, porque não tem senha), o servidor de contagem acessível só dentro da rede do Docker, nginx ajustado para MJPEG e WebSocket e o túnel da Cloudflare. Pesos, vídeos e ROI entram como volumes, então trocar de modelo não exige rebuild.',
      },
    ],
    metrics: [
      { value: '0,70', label: 'mAP@0,5 das máscaras na validação (melhor de 142 épocas)' },
      { value: '0,87', label: 'precisão das máscaras na validação' },
      { value: '16–18 fps', label: 'de medição com 20 a 40 espectadores pelo túnel' },
      { value: '85', label: 'testes automatizados que rodam em CPU, sem vídeo nem GPU' },
    ],
    metricsNote:
      'A matriz de confusão do teste foi calculada sem as cópias giradas de quadros do treino, para não haver vazamento. A classe "quebrado" teve só 2 amostras no teste: coletar mais é o próximo passo.',
    lessons: [
      'Meça o sistema inteiro, não só o modelo: o gargalo era o GIL dividido com os espectadores, não a GPU.',
      'Indicador de saúde faz parte do produto. O painel fica vermelho quando a medição cai abaixo de 15 fps ou descarta mais de 5% dos quadros, para ninguém confiar num número que deixou de valer.',
    ],
    images: {
      dashboard: {
        alt: 'Painel do Amencovision: vídeo da bandeja com máscaras coloridas por classe, contagem por classe, composição por quadro e um bloco de saúde',
        caption: 'Painel ao vivo rodando numa RTX 3050 de notebook, com o vídeo de teste em loop.',
      },
      deteccao: {
        alt: 'Amendoins numa bandeja perfurada, cada um coberto por uma máscara de segmentação com a classe e a confiança',
        caption: 'Segmentação do YOLO11 num quadro 4K: grãos inteiros, com casca e partidos.',
      },
      curvas: {
        alt: 'Dois gráficos: a perda de segmentação caindo ao longo de 142 épocas e o mAP das máscaras na validação se estabilizando perto de 0,70',
        caption: 'Curvas de treino. Melhor época: 112, com parada antecipada (paciência 30).',
      },
      matriz: {
        alt: 'Matriz de confusão no conjunto de teste: 91,8% para grãos inteiros, 97,6% para com casca e 86,6% para partidos',
        caption: 'Matriz de confusão no conjunto de teste, sem vazamento.',
      },
    },
  },

  vmPlatform: {
    title: 'Laboratório DevOps',
    category: 'DevOps · Segurança',
    summary:
      'Uma VM gratuita de 1 vCPU ARM na Oracle Cloud organizada como produção: nenhuma porta web aberta, o Traefik como única entrada, um painel em Go que usa cerca de 20 MB de RAM e CI/CD com uma chave que só consegue rodar um script.',
    role: 'Arquitetura, painel admin em Go, scripts e CI/CD',
    status: 'Em produção: este site roda nela',
    overview: [
      'A VM tinha containers soltos, cada um numa porta, logs crescendo sem limite e nenhuma visão do que acontecia lá dentro. Isso virou um laboratório, reorganizado como se fosse produção, numa máquina de 1 vCPU ARM, sem custo.',
      'O tráfego segue um único caminho: a Cloudflare (TLS, proteção contra DDoS, WAF), depois um Cloudflare Tunnel de saída aberto de dentro da VM, depois o Traefik escutando só em 127.0.0.1 e, por fim, cada sistema. O IP da VM não aparece no DNS e nenhuma porta web fica aberta para a internet. Publicar um container novo leva quatro labels.',
    ],
    flow: [
      { title: 'Visitante', detail: 'HTTPS para o domínio' },
      { title: 'Cloudflare', detail: 'TLS, proteção contra DDoS, WAF e localização do visitante' },
      { title: 'Túnel', detail: 'Conexão de saída: a VM não espera ninguém entrar' },
      { title: 'Traefik · 127.0.0.1', detail: 'Distribui por domínio e lê o Docker por um socket-proxy só de leitura' },
      { title: 'Sistemas', detail: 'Este portfólio (nginx), o estúdio de vídeos (systemd) e o painel admin' },
    ],
    highlights: [
      {
        title: 'Observabilidade sem pesar',
        body: 'Prometheus, Grafana e Loki são ótimos, e pesados demais para essa VM. O painel admin é um binário único em Go de cerca de 19 MB que usa uns 20 MB de RAM. Ele lê CPU e memória direto do /proc e dos cgroups, acompanha logs, testa a saúde HTTP e mostra o histórico de 1 h, 24 h e 7 dias.',
      },
      {
        title: 'Tráfego pelo access log, sem rastreadores',
        body: 'O painel lê o access log em JSON do Traefik, soma em memória e grava só os totais por hora e por dia. Aos 5 MB ele roda o arquivo e avisa o Traefik sem perder nenhuma linha (testado com 6 mil requisições). País, cidade e coordenadas vêm dos cabeçalhos da Cloudflare, sem base de GeoIP no disco.',
      },
      {
        title: 'Desligar sem derrubar',
        body: '"Desativar" põe uma página de "voltamos já" no lugar do site antes de parar o container ou o serviço, então o visitante nunca vê um 502. O túnel, o Traefik e o próprio painel são protegidos: podem ser reiniciados, nunca parados.',
      },
      {
        title: 'Segurança em camadas',
        body: 'Senha com bcrypt, cookie assinado com HttpOnly e SameSite=Strict, bloqueio após 5 tentativas erradas, checagem de Origin contra CSRF, Content-Security-Policy, tokens ocultados nos logs e registro de todas as ações. IP de visitante é dado pessoal pela LGPD, então expira em 30 dias.',
      },
      {
        title: 'CI/CD com uma chave que só faz uma coisa',
        body: 'O GitHub Actions faz o build de todo pull request, e um push na main envia o build por SSH. Na VM, a chave de deploy está presa com command= e restrict: ela só roda o script de publicação, que descompacta uma versão com data, troca o container nginx, testa o site e volta para a anterior se ele não responder. As 3 últimas versões ficam guardadas.',
      },
    ],
    metrics: [
      { value: '0', label: 'portas web abertas para a internet' },
      { value: '~20 MB', label: 'de RAM usados pelo painel em Go' },
      { value: '4', label: 'labels para publicar um container novo' },
      { value: '652 MB', label: 'de disco liberados com teto de logs e serviços órfãos desligados' },
    ],
    metricsNote:
      'Os logs têm teto de 10 MB × 3 por container e 200 MB no journal, e os serviços de infraestrutura rodam com limite de memória.',
    lessons: [
      'DevOps não é usar a ferramenta da moda: é escolher a solução proporcional ao problema e saber explicar onde está cada risco.',
      'Próximos passos: Cloudflare Access (zero trust) na frente do painel e um pipeline de CI/CD para o próprio painel.',
    ],
    images: {
      painel: {
        alt: 'Visão geral do painel admin: CPU, memória, swap, disco e carga da VM e um card por sistema com status, resposta HTTP, CPU, memória e botões de logs, desativar, reiniciar e manutenção',
        caption: 'Painel admin rodando localmente sobre uma réplica da stack: Traefik, socket-proxy e containers.',
      },
      trafego: {
        alt: 'Aba de tráfego com visitantes únicos, páginas vistas, requisições, erros, tempo médio, bytes enviados, um gráfico por hora e um mapa-múndi',
        caption: 'Aba de tráfego alimentada por requisições de teste locais. Em produção, a localização vem dos cabeçalhos da Cloudflare.',
      },
    },
  },

  fogo: {
    title: 'F.O.G.O.',
    category: 'Cidade inteligente · Machine learning · IoT',
    summary:
      'Uma central de operações para Marília (SP) que percebe, antecipa e recomenda. Ela roda sobre um gêmeo digital construído com dados abertos reais, porque o desafio não trazia dados.',
    role: 'Sistema inteiro: simulação, backend, modelos de ML e interface',
    status: 'Feito para um desafio',
    overview: [
      'O F.O.G.O. tem quatro módulos. A FORJA é o inventário, com tipos de equipamento criados sem código, máquina de estados e ordens de serviço. O ARGOS é o mapa ao vivo, com alertas agrupados por causa provável e despacho. O DELFOS reúne sete módulos de previsão e recomendação. O EPIMETEU confere cada previsão com o que de fato aconteceu.',
      'Não havia dados, então a cidade foi construída do zero: 5,5 mil vias e 469 pontos de interesse do OpenStreetMap, 155 bairros derivados do ViaCEP, 400 dias de clima por hora do Open-Meteo e os feriados. Sobre isso, um gerador posiciona 907 equipamentos de 15 tipos e 130 agentes e simula 12 meses, cerca de 55 mil ocorrências, com padrões que os modelos nunca veem.',
    ],
    flow: [
      { title: 'Gêmeo digital', detail: 'Equipamentos, agentes, veículos e ocorrências nas vias reais' },
      { title: 'MQTT', detail: 'Telemetria, posições e eventos pelo Mosquitto ou por um barramento em memória' },
      { title: 'PROMETHEUS', detail: 'Silêncio, cerca virtual, queda de fluxo, correlação DBSCAN e despacho' },
      { title: 'DELFOS', detail: 'LightGBM, Isolation Forest, OR-Tools e Monte Carlo' },
      { title: 'FastAPI', detail: 'REST e um WebSocket que envia só o que mudou' },
      { title: 'React + deck.gl', detail: 'Telas de operação, modo TV e app de campo' },
    ],
    highlights: [
      {
        title: 'O modelo certo para cada pergunta',
        body: 'Ocorrências são contagens, então a demanda por hexágono H3 e por hora usa LightGBM com objetivo Poisson e explicações por TreeSHAP. O risco de falha é um modelo de risco em tempo discreto, em que um equipamento que ainda não quebrou também ensina (dado censurado). Anomalias não têm rótulo, então um Isolation Forest aprende o que é normal.',
      },
      {
        title: 'Previsão que termina em ação',
        body: 'As previsões alimentam um modelo de localização de máxima cobertura (CP-SAT, OR-Tools) e uma atribuição pelo algoritmo húngaro que dizem onde posicionar cada agente. Toda tela termina numa ação, nunca só num número.',
      },
      {
        title: 'Alertas com causa provável',
        body: 'Dois batimentos perdidos viram alerta de silêncio. O DBSCAN (haversine, 450 m, 20 min) agrupa falhas simultâneas: tipos diferentes parando juntos apontam queda de energia ou de rede. Uma câmera cujo fluxo cai 70% abaixo das vizinhas em duas leituras seguidas indica provável sinistro antes de alguém relatar.',
      },
      {
        title: 'Validação honesta',
        body: 'Separação temporal (treino no passado, teste nos 45 a 60 dias mais recentes) e toda métrica ao lado de uma linha de base ingênua. O EPIMETEU mostra os padrões plantados e os aprendidos, e admite onde o modelo subestima, como em grandes eventos com poucos exemplos.',
      },
    ],
    metrics: [
      { value: '0,85', label: 'AUC do risco de falha em 7 dias (linha de base: 0,61)' },
      { value: '50%', label: 'das ocorrências nos 10% de células-hora mais arriscadas (base: 32%)' },
      { value: '17 / 20', label: 'anomalias plantadas encontradas no top 20' },
      { value: '907', label: 'equipamentos simulados de 15 tipos nas vias reais' },
    ],
    metricsNote:
      'Todos os números vêm da cidade simulada, com separação temporal e linhas de base ingênuas. Com dados reais os modelos seriam retreinados, e o botão de retreino já existe.',
    lessons: [
      'Quando não há dados, simule, mas plante os padrões, esconda dos modelos e meça se eles são redescobertos.',
      'Um único escritor no banco e uma cidade que só fala por mensagens deixaram o tempo real simples e testável.',
    ],
    images: {
      argos: {
        alt: 'Tela do ARGOS: mapa escuro de Marília com centenas de equipamentos, cartões de disponibilidade, alertas e ocorrências e uma lista de alertas com um incidente correlacionado no topo',
        caption: 'ARGOS: operação ao vivo, com uma queda correlacionada em 14 equipamentos.',
      },
      delfos: {
        alt: 'Tela do DELFOS: mapa de hexágonos colorido pelas ocorrências previstas e gráficos da previsão por hora e por região',
        caption: 'DELFOS: ocorrências previstas por hexágono para as próximas 72 horas.',
      },
      tv: {
        alt: 'Modo TV para a sala de controle: mapa da cidade com equipamentos, 98,8% de disponibilidade, agentes em atividade e alertas P1',
        caption: 'Modo TV para a sala de controle.',
      },
    },
  },

  kiplanto: {
    title: 'KiPlanto',
    category: 'Machine learning · Full stack',
    summary:
      'Diz qual cultura plantar num município a partir da análise de solo e do clima local: um Random Forest com 22 culturas, notícias de colheita da região lidas por um LLM e dados de preço e produtividade do IBGE.',
    role: 'Equipe de 3. Responsabilidades: autenticação, serviços de clima, notícias e IBGE, a leitura das notícias por LLM, testes, CI e o redesenho do frontend',
    status: 'Projeto da faculdade',
    overview: [
      'Você entra, escolhe o município e informa o N, o P e o K do solo. O KiPlanto busca o clima local no Open-Meteo, roda um Random Forest de 100 árvores que escolhe entre 22 culturas e devolve as três mais prováveis com a confiança do modelo, os valores exatos que entraram no modelo, o preço e a produtividade de cada cultura no IBGE (município, estado e Brasil) e as notícias de colheita da região, que podem reordenar candidatas próximas.',
      'O frontend (React, TypeScript e Vite) não tem regra de negócio: cada tela é uma ou mais chamadas a um serviço FastAPI em três camadas (routers, services e schemas Pydantic). Os schemas também geram a documentação OpenAPI 3.1, então o que o Swagger mostra é exatamente o que o código valida.',
    ],
    flow: [
      { title: 'App React', detail: 'Município e N, P, K; sessão Bearer em toda chamada' },
      { title: 'FastAPI', detail: 'Validação com Pydantic; login exigido em /ai, /news e /market' },
      { title: 'Open-Meteo', detail: 'Médias da previsão de 7 dias e 12 meses de chuva (ERA5)' },
      { title: 'Random Forest', detail: '100 árvores e 22 culturas: as três primeiras com a confiança' },
      { title: 'Notícias + LLM', detail: '6 fontes RSS; o OpenRouter classifica, com regras locais de reserva' },
      { title: 'IBGE', detail: 'Produção Agrícola Municipal (tabela 5457): preço e produtividade' },
    ],
    highlights: [
      {
        title: 'Notícia reordena, nunca manda',
        body: 'Cada manchete de colheita é classificada como favorável, desfavorável, mista ou neutra por um modelo de linguagem via OpenRouter, ou por regras locais quando não há chave nem orçamento. Só trocam de lugar candidatas próximas da primeira: uma cultura de 5% nunca passa uma de 44% por causa de uma manchete.',
      },
      {
        title: 'Segurança que não depende de memória',
        body: 'O login é exigido onde os routers são incluídos, no main.py, então uma rota nova desses grupos não fica aberta por esquecimento. As senhas usam scrypt com sal aleatório, o banco guarda só o hash de cada token de sessão, o login bloqueia com 429 depois de 5 tentativas em 15 minutos, e e-mail inexistente e senha errada recebem o mesmo 401.',
      },
      {
        title: 'Orçamento para a IA',
        body: 'Teto de preço por token e um orçamento por execução do servidor (US$ 1,00 por padrão). Quando ele acaba, o sistema volta às regras locais em vez de falhar.',
      },
      {
        title: 'Cache sob medida para cada fonte',
        body: 'Geocodificação e chuva histórica ficam 24 h em cache, a previsão e cada feed RSS 15 min, a resposta de /news 30 min. Nos testes ao vivo, a mesma recomendação caiu de 2.693 ms para 24 ms na segunda chamada.',
      },
    ],
    metrics: [
      { value: '348', label: 'testes automatizados, sem acesso à rede, em 36 s' },
      { value: '22', label: 'culturas entre as quais o Random Forest escolhe' },
      { value: '13', label: 'rotas documentadas em OpenAPI 3.1' },
      { value: '2.693 → 24 ms', label: 'a mesma recomendação, primeira chamada e com cache' },
    ],
    metricsNote:
      'Números do relatório do projeto, executado em 17 de novembro de 2026. O modelo foi treinado sem pH: a API aceita, registra e avisa na tela, mas ele não muda a previsão.',
    lessons: [
      'Ser honesto sobre o modelo faz parte da interface: a tela avisa que o pH é registrado mas não usado, e que o preço é a média do IBGE, não a cotação do dia.',
      'Simular todos os serviços externos nos testes (Open-Meteo, IBGE, feeds e OpenRouter) deixou os 348 testes rápidos e sem gasto com IA.',
    ],
    images: {
      resultado: {
        alt: 'Recomendação do KiPlanto para Londrina (PR): condições atuais, juta como primeira cultura com pontuação 42, os valores de solo e clima entregues ao modelo e o ranking conferido com as notícias da região',
        caption: 'Recomendação para Londrina (PR), conferida com as notícias da região. Rodado localmente com uma conta de demonstração.',
      },
      simulacao: {
        alt: 'Tela de simulação direta com controles de nitrogênio, fósforo, potássio, temperatura, umidade e chuva, e café recomendado com pontuação 70',
        caption: 'Simulação direta: as seis variáveis do modelo ajustadas à mão e recalculadas a cada mudança.',
      },
      login: {
        alt: 'Tela de entrada do KiPlanto com a ilustração da marca (uma planta em forma de K, o sol e uma faixa de solo) e o formulário de login',
        caption: 'Tela de entrada, com a ilustração da marca.',
      },
    },
  },

  cryptoSeer: {
    title: 'Vidente Cripto',
    category: 'Estatística · Projeto de estudo',
    summary:
      'Um “vidente” de bitcoin feito só com estatística (médias móveis, RSI e ADX) e um backtest com 100 mil candles de 15 minutos para ver se ele teria funcionado.',
    role: 'Projeto pessoal de estudo',
    status: 'Projeto de estudo',
    overview: [
      'Sem machine learning e sem caixa-preta. O robô busca os candles de BTC-BRL na API pública do Mercado Bitcoin e calcula tudo com pandas: médias móveis exponenciais de 9, 21 e 200 períodos, RSI e ADX com a suavização de Wilder.',
      'Um sinal de compra é um cruzamento dourado (a EMA 9 cruzando a EMA 21 para cima) que passa por quatro filtros: mercado com tendência (ADX de pelo menos 25), preço acima da EMA 200, RSI sem sobrecompra e preço no máximo 1,5% acima da EMA 9. O backtest simula R$ 1.000 com taxa de 0,1% por operação e saída em +20%.',
    ],
    flow: [
      { title: 'Candles', detail: 'API v4 do Mercado Bitcoin, BTC-BRL, 15 min' },
      { title: 'Indicadores', detail: 'EMA 9, 21 e 200, RSI 14 e ADX 14 com pandas' },
      { title: 'Sinal', detail: 'Cruzamento dourado da EMA 9 sobre a EMA 21' },
      { title: 'Filtros', detail: 'ADX, tendência pela EMA 200, RSI e distância da EMA 9' },
      { title: 'Backtest', detail: 'R$ 1.000, taxa de 0,1%, saída em +20% e relatório' },
    ],
    highlights: [
      {
        title: 'Indicadores escritos à mão',
        body: 'RSI e ADX seguem a suavização de Wilder (uma EMA com alfa = 1/n), calculados a partir do true range e do movimento direcional. Sem biblioteca de análise técnica, então cada número pode ser rastreado até a fórmula.',
      },
      {
        title: 'Os filtros fazem quase todo o trabalho',
        body: 'No backtest as médias se cruzaram 2.483 vezes, mas só 5 cruzamentos viraram entradas. Só o filtro do ADX barrou 179 sinais em mercado lateral.',
      },
      {
        title: 'Pronto para rodar sozinho',
        body: 'Um Dockerfile com uv e uma conexão com PostgreSQL foram preparados para rodar o robô num agendamento e guardar as decisões.',
      },
    ],
    metrics: [
      { value: '100 mil', label: 'candles de 15 minutos (cerca de 1.040 dias)' },
      { value: '2.483', label: 'cruzamentos dourados detectados' },
      { value: '5', label: 'entradas depois dos filtros' },
      { value: '4 × +20%', label: 'operações fechadas, todas no alvo' },
    ],
    metricsNote:
      'Backtest rodado em 2 de dezembro de 2026 com dados reais da API pública. A quinta posição ainda estava aberta no fim, no prejuízo, e essa é justamente a lição abaixo.',
    lessons: [
      'Estatística descreve o passado; não enxerga o futuro. O backtest deixou a lição clara: o sinal de entrada é a parte fácil, e as regras de saída e o stop loss decidem o resultado.',
      'Foi um projeto de estudo, e dos divertidos: escrever os indicadores do zero ensinou mais do que qualquer biblioteca ensinaria.',
    ],
    images: {
      matplotlib: {
        alt: 'Gráfico do Matplotlib com o preço de BTC-BRL em 100 mil candles, EMA 9, EMA 21 e linhas verticais marcando compras e vendas',
        caption: 'A saída do próprio robô, em Matplotlib, para o mesmo backtest.',
      },
    },
  },

  smartb100: {
    title: 'SmartB100',
    category: 'RAG · Pesquisa aplicada',
    summary:
      'Um assistente RAG auto-hospedável para suporte técnico agrícola. Ele responde a partir de manuais em PDF, se adapta a quem pergunta e marca cada resposta com uma nota de alucinação de 0 a 1.',
    role: 'Projeto em equipe (iniciação científica voluntária): interface web, implantação e conversas',
    status: 'Projeto de pesquisa',
    overview: [
      'O SmartB100 transforma uma pasta de PDFs agrícolas num serviço de perguntas e respostas com um LLM local. As respostas saem dos trechos recuperados, não da memória do modelo, e são escritas para leitores iniciantes, intermediários ou especialistas.',
      'Outro pesquisador começou o projeto e a equipe deu continuidade. Responsabilidades: a interface web em React (autenticação, histórico de conversas, avaliação das respostas e um painel de métricas de alucinação), a implantação com Docker e nginx, a migração para o Qdrant Cloud, a detecção de intenção e a API de conversas.',
    ],
    flow: [
      { title: 'Manuais em PDF', detail: 'Divisão semântica em trechos e indexação' },
      { title: 'Embeddings', detail: 'nomic-embed-text no Ollama, 768 dimensões' },
      { title: 'Qdrant', detail: 'Busca por cosseno dos trechos mais próximos' },
      { title: 'LLM', detail: 'llama3.2:3b com prompt por perfil e histórico' },
      { title: 'Verificação', detail: 'Entropia semântica gera a nota de 0 a 1 e refaz quando há incerteza' },
    ],
    highlights: [
      {
        title: 'Uma nota contínua de alucinação',
        body: 'Em vez de um classificador de sim ou não, a entropia semântica sobre várias respostas candidatas gera uma nota de 0,0 a 1,0 sem precisar de dados rotulados. Acima do limiar, a verificação refaz a resposta antes de entregar.',
      },
      {
        title: 'Retorno de quem lê',
        body: 'Na interface desenvolvida, quem lê marca se a resposta alucinou ou não, e um painel mostra esses rótulos em gráfico para a equipe comparar a nota automática com o julgamento humano.',
      },
      {
        title: 'Monólito modular, de propósito',
        body: 'Vetorizar, buscar, gerar e verificar usam o mesmo modelo de requisição e rodam dentro de uma só chamada, por isso ficam num único processo FastAPI. A verificação é a peça natural para separar se um dia precisar escalar sozinha.',
      },
      {
        title: 'Local primeiro',
        body: 'O Ollama serve o chat e os embeddings, então o pipeline principal roda offline, sem API paga. JWT com bcrypt e limite de requisições por IP protegem a API.',
      },
    ],
    metrics: [],
    metricsNote: '',
    lessons: [
      'Basear a resposta em trechos recuperados é metade do trabalho; avisar quem lê quando conferir é a outra metade.',
      'Em código de pesquisa a interface faz parte do método: é nela que as pessoas produzem os rótulos que validam a nota automática.',
    ],
    images: {},
  },

  workoutOrganizer: {
    title: 'WorkoutOrganizer',
    category: 'Full stack · .NET + React',
    summary:
      'Monte treinos por dia da semana, marque o que fez, importe a ficha da academia por foto e veja num mapa do corpo quais músculos o seu plano trabalha.',
    role: 'API, aplicação web, serviço de documentos e Docker',
    status: 'Completo, repositório público',
    overview: [
      'Três processos dividem um arquivo SQLite: uma SPA em React 19, uma API em ASP.NET Core 10 com EF Core e um serviço de documentos em FastAPI que só lê o banco. As tabelas do dataset (1.324 exercícios com imagem, GIF e tradução PT/EN) são só de leitura; as tabelas da aplicação pertencem às migrations do EF Core.',
      'A importação de ficha aceita foto, HEIC, PDF, planilha e texto. Cada tipo segue o caminho mais barato que o resolve: planilha e PDF digital viram texto determinístico, enquanto imagem e PDF escaneado vão para um LLM multimodal. Depois, cada linha é casada com o catálogo por similaridade.',
    ],
    flow: [
      { title: 'SPA React 19', detail: 'JSON com JWT Bearer; PT/EN sem recarregar' },
      { title: 'Gateway nginx', detail: 'Uma única porta publicada na frente do frontend e da API' },
      { title: 'ASP.NET Core 10', detail: 'Controllers, EF Core com SQLite e mídia estática' },
      { title: 'Serviço de documentos', detail: 'FastAPI na rede interna: extração por LLM e catálogo' },
      { title: 'workout.db', detail: 'Tabelas do dataset só de leitura e tabelas da aplicação migradas' },
    ],
    highlights: [
      {
        title: 'Tokens que giram',
        body: 'Um access token JWT de 15 minutos mais um refresh token opaco de 3 horas, trocado a cada uso. O id do usuário sempre sai do claim sub do token: nenhuma rota aceita id de dono no corpo, na query ou no caminho.',
      },
      {
        title: 'Conclusão por data, não por dia da semana',
        body: 'O exercício feito é gravado numa data absoluta, então a mesma segunda pode estar feita nesta semana e pendente na próxima, sem nenhuma rotina para "virar a semana".',
      },
      {
        title: 'Importação que não quebra com linha desconhecida',
        body: 'Exercícios que o modelo não consegue casar viram exercícios personalizados com as séries, e a origem da IA fica registrada na observação para revisão.',
      },
      {
        title: 'Mapa de calor muscular',
        body: 'Cada exercício pontua o músculo alvo (2) e os secundários (1), e a soma é projetada em 80 regiões de um corpo em SVG.',
      },
    ],
    metrics: [
      { value: '1.324', label: 'exercícios com imagem, GIF e instruções' },
      { value: '15 min / 3 h', label: 'access token / refresh token rotativo' },
      { value: '80', label: 'regiões do corpo no mapa de calor' },
    ],
    metricsNote: '',
    lessons: [
      'Mandar cada tipo de arquivo para o leitor mais barato deixa o LLM só para os casos que realmente precisam dele.',
      'Spec antes do código: cada funcionalidade começou como uma spec numerada no repositório.',
    ],
    images: {
      treino: {
        alt: 'Tela de treino no celular: abas dos dias com marcação de feito e o próximo exercício, agachamento com barra 4x8, com ilustração anatômica',
        caption: 'O treino do dia, com os dias feitos marcados.',
      },
      musculos: {
        alt: 'Mapa de calor muscular no celular: vista frontal de um corpo colorido de amarelo a vermelho conforme o quanto cada músculo é treinado',
        caption: 'Mapa de calor muscular do plano inteiro.',
      },
      calendario: {
        alt: 'Calendário do mês no celular com os dias concluídos e os dias com treino',
        caption: 'Calendário dos dias concluídos.',
      },
    },
  },

  dynamicqr: {
    title: 'DynamicQR',
    category: 'Go · MongoDB',
    summary: 'QR codes dinâmicos: imprima uma vez, troque o destino quando quiser e conte cada leitura.',
    role: 'API, armazenamento, interface e testes',
    status: 'Repositório público',
    overview: [
      'Cada QR code aponta para um link curto do serviço. O destino pode mudar sem reimprimir, e cada redirecionamento conta como uma leitura. A API é em Go com chi, os dados ficam no MongoDB (inclusive a imagem do QR, guardada em Base32) e o painel é HTML, CSS e JavaScript puros.',
      'O projeto segue desenvolvimento guiado por specs: cada funcionalidade tem spec e contrato da API antes do código, além de testes unitários em Go e um script ponta a ponta que exercita o sistema rodando.',
    ],
    flow: [
      { title: 'Painel', detail: 'HTML, CSS e JS puros: criar, editar e baixar' },
      { title: 'API em Go', detail: 'Roteador chi, REST em /api/v1 e health check' },
      { title: 'MongoDB', detail: 'QR codes com a imagem guardada em Base32' },
      { title: 'Link curto', detail: '/{slug} redireciona e conta a leitura' },
    ],
    highlights: [
      {
        title: 'Container pequeno e estático',
        body: 'Um Dockerfile multi-stage compila um binário estático e enxuto (CGO desligado) e o entrega num Alpine só com certificados e fusos horários. O Compose espera o health check do MongoDB antes de subir a aplicação.',
      },
      {
        title: 'Testes que leem o QR de verdade',
        body: 'No editor de artes, que posiciona um QR code sobre uma imagem enviada, os testes decodificam a imagem final com um leitor de QR para provar que o código continua legível depois da composição.',
      },
      {
        title: 'Limites pensados',
        body: 'O envio tem teto para que a imagem em Base32 caiba no limite de 16 MB de um documento do MongoDB.',
      },
    ],
    metrics: [{ value: '23', label: 'funções de teste em Go' }],
    metricsNote: '',
    lessons: ['Spec, contrato e script ponta a ponta primeiro: a implementação sempre teve uma definição clara de pronto.'],
    images: {
      painel: {
        alt: 'Painel do DynamicQR no tema escuro: total de QR codes e de leituras, status do servidor e cartões com os QR codes, links curtos e destinos',
        caption: 'Painel com QR codes de exemplo criados para este print.',
      },
    },
  },
}
