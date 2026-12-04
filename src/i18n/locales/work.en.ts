/**
 * Textos dos PROJETOS em inglês (fonte do formato). A mesma estrutura existe em work.pt.ts.
 * Metadados que não mudam com o idioma (ano, stack, links, imagens) ficam em src/config/projects.ts.
 *
 * Regra: só fatos tirados do código, dos READMEs e das execuções. Números sempre com a origem.
 */

export type ProjectText = {
  title: string
  category: string
  /** Uma ou duas frases: aparece nos cards e no índice */
  summary: string
  role: string
  status: string
  overview: string[]
  /** Arquitetura em etapas (até 6 para caber na linha horizontal) */
  flow: { title: string; detail: string }[]
  highlights: { title: string; body: string }[]
  metrics: { value: string; label: string }[]
  /** Contexto dos números (vazio quando não há) */
  metricsNote: string
  lessons: string[]
  /** alt + legenda de cada imagem; a chave é o `id` da imagem em src/config/projects.ts */
  images: Record<string, { alt: string; caption: string }>
}

export const workEn = {
  amencovision: {
    title: 'Amencovision',
    category: 'Computer vision · Real time',
    summary:
      'Counts and classifies peanuts on a processing tray in real time, using YOLO11 segmentation, object tracking and a live dashboard anyone on the network can watch.',
    role: 'Vision pipeline, tracking, backend, dashboard and deployment',
    status: 'Working version, tested on site',
    overview: [
      'Peanuts leave the processing line mixed: whole kernels, kernels still in the shell, split and broken ones. Amencovision watches that flow through a camera, segments every peanut, follows it from frame to frame and counts it once, when it crosses a virtual line. The composition of the batch is known while it is still moving.',
      'The model is YOLO11 instance segmentation, fine-tuned on a dataset labeled in Roboflow, cropped to the region of interest and split into 2×2 tiles. The live side is a Flask server that streams MJPEG video and sends masks, counts and health metrics over WebSocket to a dashboard built for the operator: filter classes, adjust the masks, export CSV and JSON.',
    ],
    flow: [
      { title: 'Camera', detail: 'USB, DroidCam or RTSP; ffmpeg republishes it through MediaMTX' },
      { title: 'ROI + YOLO11-seg', detail: 'Crop to the tray, inference at 960 px on the GPU' },
      { title: 'Tracking', detail: 'Stable IDs, re-identification and a counting line' },
      { title: 'Measurement process', detail: 'Encodes JPEG and JSON once per frame, never per viewer' },
      { title: 'Web process', detail: 'Flask with MJPEG and WebSocket; queues drop instead of blocking' },
      { title: 'nginx + tunnel', detail: 'The only door to the internet' },
    ],
    highlights: [
      {
        title: 'Measurement never waits for a viewer',
        body: 'Measurement and the web server used to share one Python process, and therefore one GIL. A load test through the tunnel showed the cost: 20 viewers dragged measurement from about 19 to 2 fps. Splitting them into two processes connected by queues that drop items when full kept measurement at 16–18 fps with 40 viewers.',
      },
      {
        title: 'Masks travel as polygons',
        body: 'Instead of burning masks into the JPEG, the server sends normalized polygons. The payload drops to a few KB, edges stay sharp, and the operator toggles classes, colors and opacity without touching the backend. The browser holds each frame for a short delay and draws boxes interpolated between the two nearest samples.',
      },
      {
        title: 'Thresholds that scale with the camera',
        body: 'Tracking thresholds were measured on a 3,026 px tall crop of a 4K video. The server rescales them by the ROI height of the first frame, so a 640 px camera does not glue neighboring peanuts into a single crossing.',
      },
      {
        title: 'A stack that only opens what it must',
        body: 'Docker Compose with MediaMTX (RTSP bound to loopback, because it has no password), the counting server reachable only inside the Docker network, nginx tuned for MJPEG and WebSocket, and the Cloudflare tunnel. Weights, videos and ROI are mounted as volumes, so swapping a model needs no rebuild.',
      },
    ],
    metrics: [
      { value: '0.70', label: 'mask mAP@0.5 on validation (best of 142 epochs)' },
      { value: '0.87', label: 'mask precision on validation' },
      { value: '16–18 fps', label: 'measurement with 20 to 40 viewers through the tunnel' },
      { value: '85', label: 'automated tests that run on CPU, with no video or GPU' },
    ],
    metricsNote:
      'The test confusion matrix was computed after removing rotated copies of training frames, to avoid leakage. The "broken" class had only 2 test samples: collecting more of them is the next step.',
    lessons: [
      'Benchmark the whole system, not only the model: the bottleneck was the GIL shared with the viewers, not the GPU.',
      'A health indicator is part of the product. The dashboard turns red when measurement drops below 15 fps or discards more than 5% of the frames, so nobody trusts a number that stopped being valid.',
    ],
    images: {
      dashboard: {
        alt: 'Amencovision dashboard: video of the tray with colored masks per class, counts by class, composition per frame and a health panel',
        caption: 'Live dashboard running on a laptop RTX 3050 with the test video in a loop.',
      },
      deteccao: {
        alt: 'Peanuts on a perforated tray, each one covered by a segmentation mask labeled with its class and confidence',
        caption: 'YOLO11 segmentation on a 4K frame: kernels, in-shell and split peanuts.',
      },
      curvas: {
        alt: 'Two charts: segmentation loss falling over 142 epochs and validation mask mAP settling near 0.70',
        caption: 'Training curves. Best epoch: 112, with early stopping (patience 30).',
      },
      matriz: {
        alt: 'Confusion matrix on the test split: 91.8% for kernels, 97.6% for in-shell and 86.6% for split peanuts',
        caption: 'Confusion matrix on the test split, without leakage.',
      },
    },
  },

  vmPlatform: {
    title: 'DevOps Lab',
    category: 'DevOps · Security',
    summary:
      'A free 1-vCPU ARM VM on Oracle Cloud organized like production: no open web ports, Traefik as the single entry point, a Go admin panel that uses about 20 MB of RAM and CI/CD with a key that can run exactly one script.',
    role: 'Architecture, Go admin panel, scripts and CI/CD',
    status: 'In production: this site runs on it',
    overview: [
      'The VM had loose containers, each on its own port, logs growing without limits and no view of what was happening inside. That became a lab, reorganized as if it were production, on a 1-vCPU ARM machine, at no cost.',
      'Traffic follows one path: Cloudflare (TLS, DDoS protection, WAF), then an outbound Cloudflare Tunnel opened from inside the VM, then Traefik listening only on 127.0.0.1, then each system. The VM IP is not in DNS and no web port is open to the internet. Publishing a new container takes four labels.',
    ],
    flow: [
      { title: 'Visitor', detail: 'HTTPS to the domain' },
      { title: 'Cloudflare', detail: 'TLS, DDoS protection, WAF and visitor location headers' },
      { title: 'Tunnel', detail: 'Outbound connection: the VM never waits for anyone' },
      { title: 'Traefik · 127.0.0.1', detail: 'Routes by domain and reads Docker through a read-only socket proxy' },
      { title: 'Systems', detail: 'This portfolio (nginx), the video studio (systemd) and the admin panel' },
    ],
    highlights: [
      {
        title: 'Observability without the weight',
        body: 'Prometheus, Grafana and Loki are great, and too heavy for this VM. The admin panel is a single Go binary of about 19 MB that uses about 20 MB of RAM. It reads CPU and memory straight from /proc and the cgroups, tails logs, probes HTTP health and charts 1 h, 24 h and 7 days of history.',
      },
      {
        title: 'Traffic from the access log, not from trackers',
        body: 'The panel tails the Traefik JSON access log, sums it in memory and stores only hourly and daily totals. At 5 MB it rotates the file and signals Traefik without losing a line (tested with 6,000 requests). Country, city and coordinates come from Cloudflare headers, with no GeoIP database on disk.',
      },
      {
        title: 'Turning systems off gracefully',
        body: '"Deactivate" puts a "back soon" page in place of the site before stopping the container or service, so visitors never see a 502. The tunnel, Traefik and the panel itself are protected: they can be restarted, never stopped.',
      },
      {
        title: 'Security in layers',
        body: 'bcrypt password, signed HttpOnly and SameSite=Strict cookie, lockout after 5 failed attempts, Origin check against CSRF, Content-Security-Policy, tokens masked in logs and a record of every action. Visitor IPs are personal data under Brazil’s LGPD, so they expire after 30 days.',
      },
      {
        title: 'CI/CD with a key that can do one thing',
        body: 'GitHub Actions builds every pull request, and a push to main ships the build over SSH. On the VM, the deploy key is pinned with command= and restrict: it can only run the publish script, which unpacks a timestamped release, swaps the nginx container, checks the site and rolls back if it does not answer. The last 3 releases are kept.',
      },
    ],
    metrics: [
      { value: '0', label: 'web ports open to the internet' },
      { value: '~20 MB', label: 'of RAM used by the Go admin panel' },
      { value: '4', label: 'labels to publish a new container' },
      { value: '652 MB', label: 'of disk freed by capping logs and removing orphan services' },
    ],
    metricsNote:
      'Logs are capped at 10 MB × 3 per container and 200 MB for the journal, and infrastructure services run with memory limits.',
    lessons: [
      'DevOps is not about the trendy tool: it is choosing a solution proportional to the problem and being able to explain where each risk lives.',
      'Next steps: Cloudflare Access (zero trust) in front of the panel and a CI/CD pipeline for the panel itself.',
    ],
    images: {
      painel: {
        alt: 'Admin panel overview: VM CPU, memory, swap, disk and load, plus one card per system with status, HTTP response, CPU, memory and buttons for logs, deactivate, restart and maintenance',
        caption: 'Admin panel running locally against a replica of the stack: Traefik, socket proxy and containers.',
      },
      trafego: {
        alt: 'Traffic tab with unique visitors, page views, requests, errors, average time, bytes sent, an hourly chart and a world map',
        caption: 'Traffic tab fed by local test requests. In production, location comes from Cloudflare headers.',
      },
    },
  },

  fogo: {
    title: 'F.O.G.O.',
    category: 'Smart city · Machine learning · IoT',
    summary:
      'An operations center for the city of Marília (SP) that perceives, predicts and recommends. It runs on a digital twin built from real open data, because the challenge came with no data.',
    role: 'Whole system: simulation, backend, ML models and interface',
    status: 'Built for a challenge',
    overview: [
      'F.O.G.O. has four modules. FORJA is the inventory, with equipment types created without code, a state machine and service orders. ARGOS is the live map, with alerts grouped by probable cause and dispatch. DELFOS holds seven prediction and recommendation modules. EPIMETEU checks every prediction against what actually happened.',
      'There was no data, so the city was built from scratch: 5,500 streets and 469 points of interest from OpenStreetMap, 155 neighborhoods derived from ViaCEP, 400 days of hourly weather from Open-Meteo, and holidays. On top of that, a generator places 907 devices of 15 types and 130 agents and simulates 12 months, about 55,000 incidents, with patterns the models never see.',
    ],
    flow: [
      { title: 'Digital twin', detail: 'Devices, agents, vehicles and incidents on real streets' },
      { title: 'MQTT', detail: 'Telemetry, positions and events through Mosquitto or an in-memory bus' },
      { title: 'PROMETHEUS', detail: 'Silence, geofence, flow drop, DBSCAN correlation and dispatch' },
      { title: 'DELFOS', detail: 'LightGBM, Isolation Forest, OR-Tools and Monte Carlo' },
      { title: 'FastAPI', detail: 'REST plus a WebSocket that sends only what changed' },
      { title: 'React + deck.gl', detail: 'Operations screens, TV mode and a field app' },
    ],
    highlights: [
      {
        title: 'The right model for each question',
        body: 'Incidents are counts, so demand per H3 hexagon and hour uses LightGBM with a Poisson objective and TreeSHAP explanations. Failure risk is a discrete-time hazard model, where a device that has not failed yet still teaches something (censored data). Anomalies have no labels, so an Isolation Forest learns what normal looks like.',
      },
      {
        title: 'Predictions that end in action',
        body: 'Forecasts feed a maximum-coverage location model (CP-SAT, OR-Tools) and a Hungarian assignment that tell where to post each agent. Every screen ends in an action, never just a number.',
      },
      {
        title: 'Alerts with a probable cause',
        body: 'Two missed heartbeats raise a silence alert. DBSCAN (haversine, 450 m, 20 min) groups simultaneous failures: different device types stopping together point to a power or network outage. A camera whose traffic flow drops 70% below its peers twice in a row signals a probable accident before anyone reports it.',
      },
      {
        title: 'Honest validation',
        body: 'Temporal split (train on the past, test on the most recent 45 to 60 days) and every metric next to a naive baseline. EPIMETEU shows planted versus learned patterns, and admits where the model underestimates, like large events with few examples.',
      },
    ],
    metrics: [
      { value: '0.85', label: 'AUC for 7-day failure risk (baseline: 0.61)' },
      { value: '50%', label: 'of incidents in the 10% riskiest cell-hours (baseline: 32%)' },
      { value: '17 / 20', label: 'planted anomalies found in the top 20' },
      { value: '907', label: 'simulated devices of 15 types on real streets' },
    ],
    metricsNote:
      'All numbers come from the simulated city, with a temporal split and naive baselines. With real data the models would be retrained, and the retrain button already exists.',
    lessons: [
      'When there is no data, simulate it, but plant the patterns, hide them from the models and measure whether they are rediscovered.',
      'A single writer to the database and a city that only speaks through messages kept the real-time side simple and testable.',
    ],
    images: {
      argos: {
        alt: 'ARGOS screen: dark map of Marília with hundreds of device markers, cards for availability, alerts and incidents, and an alert list with a correlated incident on top',
        caption: 'ARGOS: live operations, with an outage correlated across 14 devices.',
      },
      delfos: {
        alt: 'DELFOS screen: hexagon map colored by predicted incidents, and charts of the forecast per hour and per region',
        caption: 'DELFOS: incidents forecast per hexagon for the next 72 hours.',
      },
      tv: {
        alt: 'TV mode for the control room: city map with devices, 98.8% availability, active agents and P1 alerts',
        caption: 'TV mode for the control room.',
      },
    },
  },

  kiplanto: {
    title: 'KiPlanto',
    category: 'Machine learning · Full stack',
    summary:
      'Tells which crop to plant in a Brazilian municipality from the soil analysis and the local climate: a Random Forest over 22 crops, regional harvest news read by an LLM, and IBGE price and yield data.',
    role: 'Team of 3. Responsibilities: authentication, climate, news and IBGE services, the LLM news reading, tests, CI and the frontend redesign',
    status: 'College project',
    overview: [
      'You sign in, pick a municipality and enter the soil’s N, P and K. KiPlanto fetches the local climate from Open-Meteo, runs a 100-tree Random Forest that chooses among 22 crops and returns the top 3 with the model’s confidence, the exact values that went into the model, the IBGE price and yield of each crop (municipality, state and Brazil) and the region’s harvest news, which can reorder close candidates.',
      'The frontend (React, TypeScript and Vite) holds no business logic: every screen is one or more calls to a FastAPI service in three layers (routers, services and Pydantic schemas). The schemas also generate the OpenAPI 3.1 docs, so what Swagger shows is exactly what the code validates.',
    ],
    flow: [
      { title: 'React app', detail: 'Municipality and N, P, K; a Bearer session on every call' },
      { title: 'FastAPI', detail: 'Pydantic validation; login required on /ai, /news and /market' },
      { title: 'Open-Meteo', detail: '7-day forecast means and 12 months of rain (ERA5)' },
      { title: 'Random Forest', detail: '100 trees and 22 crops: the top 3 with confidence' },
      { title: 'News + LLM', detail: '6 RSS sources; OpenRouter classifies, local rules as a fallback' },
      { title: 'IBGE', detail: 'Municipal agricultural production (table 5457): price and yield' },
    ],
    highlights: [
      {
        title: 'News can reorder, never overrule',
        body: 'Each harvest headline is classified as favorable, unfavorable, mixed or neutral by a language model through OpenRouter, or by local rules when there is no key or budget. Only candidates close to the first one can swap places: a 5% crop never passes a 44% one because of a headline.',
      },
      {
        title: 'Security that does not rely on memory',
        body: 'Login is required where the routers are included, in main.py, so a new route in those groups cannot be left open by mistake. Passwords use scrypt with a random salt, the database stores only a hash of each session token, sign-in locks with a 429 after 5 attempts in 15 minutes, and a wrong email or password get the same 401.',
      },
      {
        title: 'A budget for the AI',
        body: 'A ceiling on the price per token and a budget per server run (US$ 1.00 by default). When it runs out, the system falls back to the local rules instead of failing.',
      },
      {
        title: 'Caches tuned per source',
        body: 'Geocoding and historical rain are cached for 24 h, the forecast and each RSS feed for 15 min, the /news answer for 30 min. In the live tests the same recommendation dropped from 2,693 ms to 24 ms on the second call.',
      },
    ],
    metrics: [
      { value: '348', label: 'automated tests, with no network access, in 36 s' },
      { value: '22', label: 'crops the Random Forest chooses from' },
      { value: '13', label: 'routes documented in OpenAPI 3.1' },
      { value: '2,693 → 24 ms', label: 'the same recommendation, first call and cached' },
    ],
    metricsNote:
      'Numbers from the project report, run on November 17, 2026. The model was trained without pH: the API accepts it, records it and says so on screen, but it does not change the prediction.',
    lessons: [
      'Being honest about the model is part of the interface: the screen says the pH is recorded but not used, and the price is the IBGE average, not today’s quote.',
      'Simulating every external service in the tests (Open-Meteo, IBGE, feeds and OpenRouter) kept 348 tests fast and free of AI costs.',
    ],
    images: {
      resultado: {
        alt: 'KiPlanto recommendation for Londrina (PR): current conditions, jute as the top crop with score 42, the soil and climate values sent to the model, and the ranking checked against regional news',
        caption: 'Recommendation for Londrina (PR), checked against the region’s news. Run locally with a demo account.',
      },
      simulacao: {
        alt: 'Direct simulation screen with sliders for nitrogen, phosphorus, potassium, temperature, humidity and rain, and coffee recommended with score 70',
        caption: 'Direct simulation: the six model variables set by hand and recalculated on every change.',
      },
      login: {
        alt: 'KiPlanto sign-in screen with the brand illustration (a K-shaped plant, the sun and a strip of soil) and the sign-in form',
        caption: 'Sign-in screen, with the brand’s illustration.',
      },
    },
  },

  cryptoSeer: {
    title: 'Crypto Seer',
    category: 'Statistics · Study project',
    summary:
      'A bitcoin “fortune teller” built only with statistics (moving averages, RSI and ADX) and a backtest over 100,000 fifteen-minute candles to see whether it would have worked.',
    role: 'Personal study project',
    status: 'Study project',
    overview: [
      'No machine learning and no black box. The bot pulls BTC-BRL candles from the public Mercado Bitcoin API and computes everything with pandas: exponential moving averages of 9, 21 and 200 periods, RSI and ADX with Wilder’s smoothing.',
      'A buy signal is a golden cross (EMA 9 crossing above EMA 21) that survives four filters: a trending market (ADX of at least 25), price above the EMA 200, RSI not overbought, and price no more than 1.5% above the EMA 9. The backtest simulates R$ 1,000 with a 0.1% fee per trade and a +20% take-profit.',
    ],
    flow: [
      { title: 'Candles', detail: 'Mercado Bitcoin API v4, BTC-BRL, 15 min' },
      { title: 'Indicators', detail: 'EMA 9, 21 and 200, RSI 14 and ADX 14 with pandas' },
      { title: 'Signal', detail: 'Golden cross of EMA 9 over EMA 21' },
      { title: 'Filters', detail: 'ADX, EMA 200 trend, RSI and distance from the EMA 9' },
      { title: 'Backtest', detail: 'R$ 1,000, 0.1% fee, +20% exit and a trade report' },
    ],
    highlights: [
      {
        title: 'Indicators written by hand',
        body: 'RSI and ADX follow Wilder’s smoothing (an EMA with alpha = 1/n), computed from true range and directional movement. No technical-analysis library, so every number can be traced back to its formula.',
      },
      {
        title: 'The filters do most of the work',
        body: 'In the backtest the averages crossed 2,483 times, but only 5 crossings became entries. The ADX filter alone blocked 179 signals in sideways markets.',
      },
      {
        title: 'Ready to run unattended',
        body: 'A Dockerfile with uv and a PostgreSQL connection were prepared to run the bot on a schedule and store its decisions.',
      },
    ],
    metrics: [
      { value: '100k', label: 'candles of 15 minutes (about 1,040 days)' },
      { value: '2,483', label: 'golden crosses detected' },
      { value: '5', label: 'entries after the filters' },
      { value: '4 × +20%', label: 'closed trades, all at the take-profit' },
    ],
    metricsNote:
      'Backtest run on December 2, 2026 with real data from the public API. The fifth position was still open at the end and under water, which is exactly the lesson below.',
    lessons: [
      'Statistics describe the past; they do not see the future. The backtest made the real lesson clear: entry signals are the easy part, and exit rules and a stop-loss decide the result.',
      'It was a study project, and a fun one: writing the indicators from scratch taught more than any library would.',
    ],
    images: {
      matplotlib: {
        alt: 'Matplotlib chart of the BTC-BRL price over 100,000 candles with EMA 9, EMA 21 and vertical lines marking buys and sells',
        caption: 'The bot’s own Matplotlib output for the same backtest.',
      },
    },
  },

  smartb100: {
    title: 'SmartB100',
    category: 'RAG · Applied research',
    summary:
      'A self-hostable RAG assistant for agricultural technical support. It answers from PDF manuals, adapts to the reader and tags every answer with a hallucination score from 0 to 1.',
    role: 'Team project (volunteer undergraduate research): web interface, deployment and conversations',
    status: 'Research project',
    overview: [
      'SmartB100 turns a folder of agricultural PDFs into a question-answering service backed by a local LLM. Answers come from retrieved passages, not from the model’s memory, and are written for beginner, intermediate or expert readers.',
      'Another researcher started the project and the team carried it on. Responsibilities: the React web interface (authentication, conversation history, feedback on answers and a hallucination metrics panel), the Docker and nginx deployment, the move to Qdrant Cloud, intent detection and the conversations API.',
    ],
    flow: [
      { title: 'PDF manuals', detail: 'Semantic chunking and indexing' },
      { title: 'Embeddings', detail: 'nomic-embed-text on Ollama, 768 dimensions' },
      { title: 'Qdrant', detail: 'Cosine search for the top-k passages' },
      { title: 'LLM', detail: 'llama3.2:3b with a profile-aware prompt and history' },
      { title: 'Verification gate', detail: 'Semantic entropy gives a 0–1 score and retries when too uncertain' },
    ],
    highlights: [
      {
        title: 'A continuous hallucination score',
        body: 'Instead of a yes-or-no classifier, semantic entropy over several candidate answers gives a score from 0.0 to 1.0 without labeled data. Above the threshold, the gate retries before answering.',
      },
      {
        title: 'Feedback the reader can give',
        body: 'In the interface built for the project, the reader marks an answer as hallucinated or not, and a panel charts those labels so the team can compare the automatic score with human judgment.',
      },
      {
        title: 'A modular monolith, on purpose',
        body: 'Embed, search, generate and verify share the same request model and run within one request, so they live in one FastAPI process. Verification is the natural piece to extract if it ever needs to scale on its own.',
      },
      {
        title: 'Local first',
        body: 'Ollama serves chat and embeddings, so the core pipeline runs offline with no paid API. JWT with bcrypt and per-IP rate limiting protect the API.',
      },
    ],
    metrics: [],
    metricsNote: '',
    lessons: [
      'Grounding answers in retrieved passages is half the job; telling the reader when to double-check is the other half.',
      'In research code the interface is part of the method: it is where people produce the labels that validate the automatic score.',
    ],
    images: {},
  },

  workoutOrganizer: {
    title: 'WorkoutOrganizer',
    category: 'Full stack · .NET + React',
    summary:
      'Plan workouts by weekday, check off what you did, import your gym sheet from a photo and see on a body map which muscles your plan works.',
    role: 'API, web app, document service and Docker setup',
    status: 'Complete, public repository',
    overview: [
      'Three processes share one SQLite file: a React 19 single-page app, an ASP.NET Core 10 API with EF Core, and a FastAPI document service that only reads the database. Dataset tables (1,324 exercises with images, GIFs and PT/EN translations) are read-only; application tables belong to EF Core migrations.',
      'Importing a gym sheet accepts photos, HEIC, PDF, spreadsheets and text. Each type takes the cheapest path that solves it: spreadsheets and digital PDFs become deterministic text, while images and scanned PDFs go to a multimodal LLM. Each line is then fuzzy-matched against the catalog.',
    ],
    flow: [
      { title: 'React 19 SPA', detail: 'JSON with a Bearer JWT; PT/EN without reloading' },
      { title: 'nginx gateway', detail: 'A single published port in front of frontend and API' },
      { title: 'ASP.NET Core 10', detail: 'Controllers, EF Core on SQLite and static media' },
      { title: 'Document service', detail: 'FastAPI on the internal network: LLM extraction and fuzzy catalog' },
      { title: 'workout.db', detail: 'Read-only dataset tables and migrated app tables' },
    ],
    highlights: [
      {
        title: 'Tokens that rotate',
        body: 'A 15-minute JWT access token plus an opaque 3-hour refresh token, rotated on every use. The user id always comes from the token’s sub claim: no route accepts an owner id from the body, the query or the path.',
      },
      {
        title: 'Completion by date, not by weekday',
        body: 'A finished exercise is stored on an absolute date, so the same Monday can be done this week and pending the next, with no job to “turn the week”.',
      },
      {
        title: 'Imports that never fail on unknown lines',
        body: 'Exercises the model cannot match are saved as custom exercises with their sets, and the AI’s provenance stays in the notes for review.',
      },
      {
        title: 'Muscle heatmap',
        body: 'Each exercise scores its target muscle (2) and its secondary muscles (1), and the sum is projected onto 80 regions of an SVG body.',
      },
    ],
    metrics: [
      { value: '1,324', label: 'exercises with images, GIFs and instructions' },
      { value: '15 min / 3 h', label: 'access token / rotating refresh token' },
      { value: '80', label: 'body regions on the muscle heatmap' },
    ],
    metricsNote: '',
    lessons: [
      'Routing each file type to its cheapest reader keeps the LLM for the cases that really need it.',
      'Specs before code: every feature started as a numbered spec in the repository.',
    ],
    images: {
      treino: {
        alt: 'Workout screen on a phone: weekday tabs with check marks and the next exercise, a barbell squat 4x8, with an anatomical illustration',
        caption: 'The day’s workout, with finished days checked.',
      },
      musculos: {
        alt: 'Muscle heatmap on a phone: front view of a body colored from yellow to red according to how much each muscle is trained',
        caption: 'Muscle heatmap of the whole plan.',
      },
      calendario: {
        alt: 'Monthly calendar on a phone with finished and scheduled days',
        caption: 'Calendar of finished days.',
      },
    },
  },

  dynamicqr: {
    title: 'DynamicQR',
    category: 'Go · MongoDB',
    summary: 'Dynamic QR codes: print once, change the destination whenever you want and count every scan.',
    role: 'API, storage, interface and tests',
    status: 'Public repository',
    overview: [
      'Each QR code points to a short link on the service. The destination can change without reprinting, and every redirect counts as a scan. The API is written in Go with chi, data lives in MongoDB (including the QR image, stored as Base32) and the control panel is plain HTML, CSS and JavaScript.',
      'The project follows spec-driven development: each feature has a spec and an API contract before any code, plus Go unit tests and an end-to-end script that exercises the running system.',
    ],
    flow: [
      { title: 'Panel', detail: 'Plain HTML, CSS and JS: create, edit and download' },
      { title: 'Go API', detail: 'chi router, REST under /api/v1 and a health check' },
      { title: 'MongoDB', detail: 'QR codes with the image stored as Base32' },
      { title: 'Short link', detail: '/{slug} redirects and counts the scan' },
    ],
    highlights: [
      {
        title: 'A small, static container',
        body: 'A multi-stage Dockerfile compiles a static, stripped binary (CGO off) and ships it on Alpine with only certificates and time zones. Compose waits for the MongoDB health check before starting the app.',
      },
      {
        title: 'Tests that actually scan the QR',
        body: 'For the art editor, which places a QR code on an uploaded image, the tests decode the final image with a QR reader to prove the code still scans after composition.',
      },
      {
        title: 'Limits by design',
        body: 'Uploads are capped so a Base32-encoded image stays under the 16 MB limit of a MongoDB document.',
      },
    ],
    metrics: [{ value: '23', label: 'Go test functions' }],
    metricsNote: '',
    lessons: ['Spec, contract and end-to-end script first: the implementation always had a clear definition of done.'],
    images: {
      painel: {
        alt: 'DynamicQR panel in dark mode: totals of QR codes and scans, server status and cards with QR codes, short links and destinations',
        caption: 'Control panel with sample QR codes created for this screenshot.',
      },
    },
  },
} satisfies Record<string, ProjectText>
