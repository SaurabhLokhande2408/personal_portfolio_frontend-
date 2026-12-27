export const projects = [
  {
    id: 'meow',
    index: '01',
    title: 'MEOW',
    fullName: 'Model Evaluation & Optimization Workbench',
    category: 'Machine Learning · Deployed',
    status: 'Deployed on AWS EC2',
    accent: '#A65E4F',
    tagline:
      'End-to-end deployed ML experimentation platform with 9 classifiers, 750 hyperparameter-search fits, ensembles, and live WebSocket training logs.',
    description:
      'What started as a Customer Churn Analysis project evolved into a deployed ML experimentation platform. Built with a FastAPI multiprocessing backend, WebSocket live logs, job cancellation, session control, model persistence, and Caddy + Let\'s Encrypt on AWS EC2 (Ubuntu) paired with React on Vercel.',
    problem:
      'Comparing multiple ML algorithms consistently across preprocessing, cross-validation folds, tuning, and ensembles breaks down across ad-hoc notebooks.',
    approach:
      'Engineered a modular pipeline: Preprocessing → 9-Model Training → RandomizedSearchCV (5 models × 30 candidates × 5-fold CV = 750 fits) → Soft Voting (XGBoost, CatBoost, LightGBM) & Stacking (XGBoost, KNN, Logistic Regression, Random Forest → LR meta-learner) → Evaluation.',
    capabilities: [
      '9 classifiers: KNN, LR, DT, RF, SVM, Naive Bayes, XGBoost, CatBoost, LightGBM',
      '750 total hyperparameter fits (RandomizedSearchCV × 5-fold CV)',
      'Soft Voting (XGB + CatBoost + LightGBM) & Stacking Ensemble',
      'FastAPI multiprocessing background training & job cancellation',
      'WebSocket live training logs & artifact persistence',
      'Deployed: AWS EC2 (Ubuntu) · Caddy · Let\'s Encrypt · React + Vercel',
    ],
    algorithms: [
      'KNN',
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'SVM',
      'Naive Bayes',
      'XGBoost',
      'CatBoost',
      'LightGBM',
    ],
    technologies: ['Python', 'FastAPI', 'Scikit-learn', 'XGBoost', 'CatBoost', 'LightGBM', 'AWS EC2', 'React'],
    pipeline: [
      { step: '01', label: 'Preprocess' },
      { step: '02', label: '9 Models' },
      { step: '03', label: '750 CV Fits' },
      { step: '04', label: 'Voting & Stack' },
      { step: '05', label: 'WebSocket Logs' },
      { step: '06', label: 'AWS EC2 Live' },
    ],
    experimentalResults: {
      disclaimer:
        'Documented experimental results from the customer churn benchmark dataset. Runs on a small EC2 instance (~20 min full run due to limited compute).',
      ensembles: [
        {
          name: 'Soft Voting Ensemble',
          metrics: [
            { label: 'Accuracy', value: 85.24 },
            { label: 'Precision', value: 75.62 },
            { label: 'Recall', value: 65.51 },
            { label: 'F1 Score', value: 70.2 },
            { label: 'ROC AUC', value: 91.35 },
          ],
        },
        {
          name: 'Stacking Ensemble',
          metrics: [
            { label: 'Accuracy', value: 85.81 },
            { label: 'Precision', value: 76.36 },
            { label: 'Recall', value: 67.38 },
            { label: 'F1 Score', value: 71.59 },
          ],
        },
      ],
    },
    links: {
      github: 'https://github.com/SaurabhLokhande2408/customer-churn-engine-frontend',
      githubBackend: 'https://github.com/SaurabhLokhande2408/customer-churn-engine-backend',
      demo: 'https://customer-churn-engine-frontend.vercel.app/',
    },
  },
  {
    id: 'argus',
    index: '02',
    title: 'ARGUS',
    fullName: 'Flood Analysis & Decision-Support System',
    category: 'Hult Prize 2026 · 2nd Place',
    status: 'Runner-up (Team)',
    accent: '#89947D',
    tagline:
      'Disaster-response flood analysis and decision-support system built with Team ARGUS — 2nd place at Hult Prize India OnCampus Program 2026.',
    description:
      'Focused not just on detecting floods, but answering what should be done next. Bridges planning, analysis, and on-ground resource allocation during critical flood windows. Contributed as Frontend, Automation & Business Analyst alongside Vishal Thakur, Parth Hode, and Aish Pal.',
    problem:
      'During critical flood windows, raw alerts alone do not guide fast, prioritized resource allocation across affected areas.',
    approach:
      'Combined user-facing crisis dashboards, workflow automation, and business analysis translating disaster-response needs into clear system requirements.',
    capabilities: [
      '2nd place — Hult Prize India OnCampus Program 2026 (RMDSSOE)',
      'Data-driven prioritization for flood resource allocation',
      'Role: Frontend, Automation & Business Analyst',
      'Built with Vishal Thakur, Parth Hode, and Aish Pal',
    ],
    technologies: ['Frontend', 'Automation', 'Decision Support', 'Business Analysis'],
    pipeline: [
      { step: '01', label: 'Flood Signals' },
      { step: '02', label: 'Analysis' },
      { step: '03', label: 'Prioritization' },
      { step: '04', label: 'Action Plan' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'gringotts',
    index: '03',
    title: 'Gringotts',
    fullName: 'Wizarding Wealth Management — Stock Watchlist',
    category: 'Full-Stack · Auth & APIs',
    status: 'Verified Project',
    accent: '#D6B36A',
    tagline:
      'Full-stack wizarding-themed stock watchlist built from scratch to master FastAPI dependency injection, bcrypt, JWT signing, and live market data.',
    description:
      'Built to truly understand authentication beyond tutorials. Features a clean FastAPI dependency chain (get_token → verify_token → protected route), bcrypt password hashing, python-jose JWTs (exp, iat, jti claims), SQLAlchemy ORM, yahooquery resilient market fallbacks, and a React + Vite frontend with skeleton loaders and optimistic deletes.',
    problem:
      'Tutorials often show how to add auth without explaining password hashing, signed JWT payloads, or protected dependency chains.',
    approach:
      'Hand-wrote the entire backend auth pipeline, Pydantic validation bouncers, SQLAlchemy models, live yahooquery fallback (regular → preMarket → postMarket), and React client.',
    capabilities: [
      'FastAPI dependency injection chain (get_token → verify_token)',
      'Bcrypt (passlib) hashing + python-jose JWT (exp, iat, jti)',
      'Live stock quotes via yahooquery with resilient market fallbacks',
      'React + Vite UI with skeleton loaders & optimistic delete',
      'SQLAlchemy ORM + Pydantic validation schemas',
    ],
    technologies: ['FastAPI', 'React', 'Vite', 'JWT', 'Bcrypt', 'SQLAlchemy', 'yahooquery'],
    pipeline: [
      { step: '01', label: 'Login (Bcrypt)' },
      { step: '02', label: 'Sign JWT' },
      { step: '03', label: 'Verify Token' },
      { step: '04', label: 'yahooquery' },
      { step: '05', label: 'Watchlist UI' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'ford-predictor',
    index: '04',
    title: 'Ford Price ML',
    fullName: 'Ford Used-Car Price Predictor',
    category: 'Machine Learning · LLM API',
    status: 'Verified Metrics',
    accent: '#795548',
    tagline:
      'Random Forest resale price predictor trained on ~17,800 UK used-car listings with FastAPI backend and Groq LLM car-info enrichment.',
    description:
      'Combines a 200-tree Random Forest Regressor (R²: 0.928, MAE: £877, RMSE: £1,249) trained on ~17,800 Kaggle UK used-car listings with a FastAPI validation API and Groq LLM for structured vehicle information.',
    problem:
      'Estimating accurate used-car resale values while avoiding data leakage and surfacing readable vehicle context.',
    approach:
      'Built an end-to-end Scikit-learn pipeline evaluated with R², MAE, and RMSE alongside Actual vs. Predicted and correlation diagnostics, served via FastAPI + Groq.',
    capabilities: [
      'Random Forest Regressor (200 trees) on ~17,800 UK listings',
      'Verified test metrics: R² 0.928 · MAE £877 · RMSE £1,249',
      'FastAPI backend with strict input validation',
      'Groq LLM integration for structured car details',
    ],
    technologies: ['Python', 'Random Forest', 'Scikit-learn', 'FastAPI', 'Groq LLM'],
    pipeline: [
      { step: '01', label: '17.8k Listings' },
      { step: '02', label: 'Clean Pipeline' },
      { step: '03', label: 'RF (200 trees)' },
      { step: '04', label: 'FastAPI + Groq' },
    ],
    note: 'The 253 MB serialized model exceeds typical free-tier hosting limits; preparing AWS deployment without sacrificing accuracy.',
    links: { github: null, demo: null },
  },
  {
    id: 'pepper',
    index: '05',
    title: 'P.E.P.P.E.R.',
    fullName: 'AI-Assisted Missing Person Identification',
    category: 'HackSutra 2026 · UX in AI',
    status: 'Hackathon Build',
    accent: '#A65E4F',
    tagline:
      'Human-in-the-loop missing-person identification interface built at HackSutra 2026 (GDG On Campus SKNCOE, Pune).',
    description:
      'Addresses fragmented data and slow cross-agency coordination in the critical first 24–48 hours. Uses deep learning face embeddings to surface high-confidence matches while keeping humans in control. Served as Frontend Developer prioritizing calm, predictable, low-cognitive-load UI.',
    problem:
      'Investigators under stress face cluttered tools during high-stakes, time-critical missing-person searches.',
    approach:
      'Designed a clean React interface centered on clarity, human-in-the-loop verification, and psychological safety.',
    capabilities: [
      'Built during HackSutra 2026 (Build with Google)',
      'Role: Frontend Developer (UI as operational infrastructure)',
      'Deep learning face-embedding pipeline (OpenCV, YOLO, ArcFace)',
      'Calm, predictable human-in-the-loop match review workflow',
      'Aligned with responsible AI principles',
    ],
    technologies: ['React.js', 'Python', 'OpenCV', 'YOLO', 'ArcFace', 'NumPy', 'Human-in-the-Loop AI'],
    pipeline: [
      { step: '01', label: 'Case Intake' },
      { step: '02', label: 'Face Embeddings' },
      { step: '03', label: 'Match Surfacing' },
      { step: '04', label: 'Human Review' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'hoop-forecast',
    index: '06',
    title: 'Hoop Forecast',
    fullName: 'NBA Next-Season Points Predictor',
    category: 'Machine Learning · Sports Analytics',
    status: 'First ML Project',
    accent: '#D6B36A',
    tagline:
      'First machine learning project predicting NBA players\' next-season PPG from 33,000+ records across 79 seasons (1947–2026).',
    description:
      'Built to master preprocessing, categorical encoding, scaling, target engineering (linking current-season stats to next-season PPG in Pandas), training, and regression evaluation (MAE: 2.53, MSE: 10.96, RMSE: 3.31, R²: 0.74).',
    problem:
      'Raw historical NBA tables do not include a next-season scoring target column for supervised prediction.',
    approach:
      'Engineered temporal target linkage in Pandas across 79 seasons, carefully cleaned missing data, encoded features, and evaluated regression error metrics.',
    capabilities: [
      '33,000+ player-season records (1947–2026, 79 seasons)',
      'Custom next-season target linkage using Pandas',
      'Verified metrics: MAE 2.53 · MSE 10.96 · RMSE 3.31 · R² 0.74',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    pipeline: [
      { step: '01', label: '33k+ Records' },
      { step: '02', label: 'Target Link' },
      { step: '03', label: 'Encode & Scale' },
      { step: '04', label: 'R²: 0.74' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'marcus',
    index: '07',
    title: 'Marcus',
    fullName: 'Intelligent Lead Generation & Outreach Agent',
    category: 'AI Agents / Lead Generation',
    status: 'Agentic Workflow',
    accent: '#89947D',
    tagline:
      'Multi-step research agent automating business discovery, website/Instagram & Meta Pixel inspection, qualification, and outreach.',
    description:
      'Combines web research APIs with LLM analysis to discover prospects, inspect their digital presence, generate lead intelligence, and support API-backed email outreach workflows.',
    problem:
      'Manual prospecting requires repeatedly searching businesses, checking websites and social presence, inspecting tracking readiness, and drafting context-aware outreach.',
    approach:
      'Designed as a sequential multi-step agentic workflow enriching structured lead context at each stage.',
    capabilities: [
      'Business & prospect discovery via Tavily API',
      'Website, Instagram & Meta Pixel inspection',
      'LLM lead intelligence & qualification',
      'Email outreach through an email API',
    ],
    technologies: ['Python', 'Groq', 'Tavily API', 'LLMs', 'Agentic Workflows'],
    pipeline: [
      { step: '01', label: 'Discovery' },
      { step: '02', label: 'Research' },
      { step: '03', label: 'Digital Check' },
      { step: '04', label: 'Intelligence' },
      { step: '05', label: 'Qualify' },
      { step: '06', label: 'Outreach' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'lucia',
    index: '08',
    title: 'Lucia',
    fullName: 'AI Competitive Intelligence Engine',
    category: 'AI / Competitive Intelligence',
    status: 'Intelligence Engine',
    accent: '#A65E4F',
    tagline:
      'Research pipeline investigating businesses, exploring entity resolution, identifying competitors, and generating strategic insights.',
    description:
      'Structures multi-source web research, explores probabilistic entity resolution and record linkage, identifies competitors, and supports content calendar generation.',
    problem:
      'Mapping a real competitive landscape requires connecting fragmented signals across websites and noisy entity mentions.',
    approach:
      'Separates web research, entity resolution exploration, competitor ID, structured extraction, and strategic synthesis.',
    capabilities: [
      'Competitor discovery & web research',
      'Probabilistic entity resolution exploration',
      'Digital presence analysis & insights',
      'Content calendar generation',
    ],
    technologies: ['Python', 'Groq', 'Tavily API', 'LLMs', 'Data Processing'],
    pipeline: [
      { step: '01', label: 'Research' },
      { step: '02', label: 'Entity Match' },
      { step: '03', label: 'Competitors' },
      { step: '04', label: 'Extraction' },
      { step: '05', label: 'Insights' },
    ],
    note: 'Entity resolution / record linkage is documented accurately as active exploration.',
    links: { github: null, demo: null },
  },
  {
    id: 'fraudshield',
    index: '09',
    title: 'FraudShield',
    fullName: 'FinTech AI Fraud Detection',
    category: 'FinTech / Artificial Intelligence',
    status: 'Project Showcase',
    accent: '#795548',
    tagline:
      'Fintech ML project exploring how to surface potentially suspicious transaction patterns for review.',
    description:
      'Models structured transaction preprocessing and supervised ML classification to flag suspicious transaction signals cleanly.',
    problem:
      'Rare anomalous patterns hide inside high-volume legitimate transaction streams.',
    approach:
      'Organized around input validation, cleaning, feature prep, classification, and risk flagging.',
    capabilities: [
      'Transaction data cleaning & feature preparation',
      'Supervised ML classification workflow',
      'Suspicious pattern flagging pipeline',
    ],
    technologies: ['Python', 'Scikit-learn', 'Machine Learning', 'Data Processing'],
    pipeline: [
      { step: '01', label: 'Input' },
      { step: '02', label: 'Clean' },
      { step: '03', label: 'Features' },
      { step: '04', label: 'Classifier' },
      { step: '05', label: 'Risk Flag' },
    ],
    note: 'No performance metrics or production deployment claims are listed until verified.',
    links: { github: null, demo: null },
  },
  {
    id: 'leave-api',
    index: '10',
    title: 'Leave API',
    fullName: 'FastAPI Employee Leave Management REST API',
    category: 'Backend Engineering',
    status: 'First REST API',
    accent: '#89947D',
    tagline:
      'First production-style CRUD REST API hand-built from scratch using FastAPI, SQLAlchemy, PostgreSQL, and Pydantic.',
    description:
      'Built without copying tutorials to learn how every backend layer communicates — from incoming HTTP request validation through SQLAlchemy ORM down to PostgreSQL and back, with auto-generated Swagger documentation.',
    problem:
      'Understanding clean modular backend architecture across database sessions, ORM models, schemas, and routes.',
    approach:
      'Separated database, models, Pydantic schemas, and routers with full CRUD and proper HTTP status/error handling.',
    capabilities: [
      'Full CRUD REST API (create, read, update, delete)',
      'SQLAlchemy ORM + PostgreSQL persistence',
      'Pydantic request/response validation & Swagger docs',
    ],
    technologies: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'Python'],
    pipeline: [
      { step: '01', label: 'HTTP Request' },
      { step: '02', label: 'Pydantic' },
      { step: '03', label: 'Router' },
      { step: '04', label: 'SQLAlchemy' },
      { step: '05', label: 'PostgreSQL' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'cinemetrics',
    index: '11',
    title: 'CineMetrics',
    fullName: 'Backend Movie Analytics Pipeline',
    category: 'Data Analytics · Python',
    status: 'First Analytics System',
    accent: '#D6B36A',
    tagline:
      'Modular Python, Pandas, and NumPy analytics pipeline processing movie datasets into ROI, volatility, and correlation insights.',
    description:
      'First structured backend data pipeline emphasizing vectorized computation, modular design, and statistical reasoning over ad-hoc scripts.',
    problem:
      'Extracting reliable financial and performance patterns from messy movie datasets.',
    approach:
      'Built a clean 3-stage pipeline (clean → metrics → analysis) covering ROI, std-dev volatility, flop rate, and budget/revenue/rating correlation.',
    capabilities: [
      'Data cleaning, validation & ROI computation',
      'Grouped stats, std-dev volatility & flop-rate detection',
      'Correlation analysis across budget, revenue & rating',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Data Analysis'],
    pipeline: [
      { step: '01', label: 'Clean' },
      { step: '02', label: 'Metrics' },
      { step: '03', label: 'Analysis' },
    ],
    links: { github: null, demo: null },
  },
  {
    id: 'codeutil',
    index: '12',
    title: 'CODEUTIL',
    fullName: 'AI-Assisted Developer Utility Platform',
    category: 'AI / Developer Tools',
    status: 'Team Build · Arthirmus',
    accent: '#89947D',
    tagline:
      'Team developer-tool platform combining a React frontend, FastAPI backend, and RAG-powered retrieval over a vector database.',
    description:
      'Built collaboratively with Team CodeUtil under Arthirmus. Connects a clean React interface with a FastAPI REST backend and retrieval-augmented generation (RAG) backed by a vector database for smarter developer workflows.',
    problem: 'Developers lose time switching between docs, snippets, and fragmented tooling while debugging and building.',
    approach: 'Paired a modular React client and FastAPI service layer with RAG over a vector database for contextual retrieval.',
    capabilities: [
      'Full-stack React + FastAPI API architecture',
      'RAG pipeline backed by a vector database',
      'Built collaboratively with Team CodeUtil (Arthirmus)',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'RAG', 'Vector Database'],
    pipeline: [
      { step: '01', label: 'React UI' },
      { step: '02', label: 'FastAPI' },
      { step: '03', label: 'Vector DB' },
      { step: '04', label: 'RAG Response' },
    ],
    links: { github: null, demo: 'https://www.arthirmus.in/work' },
  },
  {
    id: 'knight-eyes',
    index: '13',
    title: 'Knight Eyes Security',
    fullName: 'Knight Eyes Security Services — Business Website',
    category: 'Client Project · Full-Stack & SEO',
    status: 'Client Project · Live Scope',
    accent: '#A65E4F',
    tagline:
      'Full-stack business website for a Pune-based security services company with FastAPI backend, CAPTCHA, email inquiry flow, and SEO/GEO/AEO work.',
    description:
      'Individual client build listed on Arthirmus. Delivered a modern Next.js + Tailwind CSS frontend integrated with a Python FastAPI backend for customer inquiries, email delivery, CAPTCHA verification, and CORS configuration — plus branded SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO).',
    problem:
      'Building a trustworthy digital presence for a local security-services business while improving visibility across both traditional search and AI-powered discovery.',
    approach:
      'Built responsive service and inquiry pages in Next.js/Tailwind backed by FastAPI + email + CAPTCHA, then audited branded search discoverability and LLM readability. Planning AWS migration (S3, CloudFront, Lambda, API Gateway, SES, Route 53, ACM, CloudWatch).',
    capabilities: [
      'Modern Next.js & Tailwind CSS responsive business site',
      'Python FastAPI backend with inquiry & email workflows',
      'CAPTCHA integration & CORS security configuration',
      'Traditional SEO, GEO & AEO visibility improvements',
      'Planned AWS architecture: S3, CloudFront, Lambda, API Gateway, SES',
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Python', 'FastAPI', 'CAPTCHA', 'SEO / GEO / AEO'],
    pipeline: [
      { step: '01', label: 'Next.js UI' },
      { step: '02', label: 'CAPTCHA Check' },
      { step: '03', label: 'FastAPI Mail' },
      { step: '04', label: 'SEO / GEO / AEO' },
    ],
    links: {
      github: null,
      demo: 'https://knighteyesservices.com/',
    },
  },
  {
    id: 'arthirmus-studio',
    index: '14',
    title: 'Arthirmus Studio',
    fullName: 'Arthirmus — AI Engineering & Software Studio Website',
    category: 'Live Production · Studio Website',
    status: 'Live at arthirmus.in',
    accent: '#D6B36A',
    tagline:
      'Official studio website I designed and built for Arthirmus — showcasing 4 founders, 34 projects, 5 flagship AI systems, services, and process.',
    description:
      'Arthirmus is our AI engineering and software studio focused on agentic AI, autonomous systems, intelligent data systems, workflow automation, and custom software. Built the official multi-page web platform with member-filtered project galleries, flagship case studies, service breakdowns, and inquiry flows.',
    problem:
      'Unifying 34 projects across four founders into one cohesive, trustworthy studio presence that clearly communicates capabilities and process.',
    approach:
      'Designed an editorial studio platform featuring a 5-system flagship showcase, filterable project gallery (/work?member=...), 4-stage delivery process (Discover → Prototype → Deploy → Evolve), and direct project inquiry routing.',
    capabilities: [
      'Co-founder studio platform (4 founders · 34 projects · 5 flagships)',
      'Filterable project gallery by founder & individual case-study pages',
      'Core disciplines: AI Applications, Data Systems, Automation, Custom Software',
      'Live contact, services, studio story & privacy routes',
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Full-Stack Web', 'SEO', 'Product Design'],
    pipeline: [
      { step: '01', label: 'Discover' },
      { step: '02', label: 'Prototype' },
      { step: '03', label: 'Deploy' },
      { step: '04', label: 'Evolve' },
    ],
    links: { github: null, demo: 'https://www.arthirmus.in/' },
  },
  {
    id: 'aws-sbg-website',
    index: '15',
    title: 'AWS SBG Website',
    fullName: 'AWS Student Builder Group — Chapter Website',
    category: 'Web Development · Community',
    status: 'Listed on Arthirmus',
    accent: '#89947D',
    tagline:
      'Web platform for the RMDSTIC AWS Student Builder Group community, featured among my projects on Arthirmus.',
    description:
      'Built to support the AWS Student Builder Group at RMDSTIC, Pune — helping students discover chapter updates, cloud events, and community initiatives.',
    problem: 'Giving a fast-growing 350+ member student tech community a central, discoverable web hub.',
    approach: 'Focused on clean responsive web presentation for events, community identity, and student onboarding.',
    capabilities: [
      'Supports RMDSTIC AWS Student Builder Group (350+ members)',
      'Featured in my Arthirmus founder project portfolio',
    ],
    technologies: ['Web Development', 'Frontend', 'Community Platform'],
    pipeline: [
      { step: '01', label: 'Community Hub' },
      { step: '02', label: 'Events' },
      { step: '03', label: 'Onboarding' },
    ],
    links: { github: null, demo: 'https://www.arthirmus.in/work?member=saurabh' },
  },
  {
    id: 'kushalai',
    index: '16',
    title: 'KushalAI',
    fullName: 'KushalAI — Interactive AI Demo Frontend',
    category: 'Frontend Prototype · Vercel',
    status: 'Demo Frontend Only',
    accent: '#A65E4F',
    tagline:
      'Deployed interactive demo frontend hosted on Vercel exploring an AI-focused web interface (backend not built yet).',
    description:
      'Live frontend prototype deployed at kushalai.vercel.app to showcase the UI/UX flow and visual concept before implementing backend services.',
    problem:
      'Validating an AI product interface and user journey quickly before investing in backend infrastructure.',
    approach:
      'Built and deployed a responsive demo frontend on Vercel so the product experience can be explored live.',
    capabilities: [
      'Live deployed demo frontend on Vercel',
      'Clean responsive UI/UX prototype',
      'Backend service intentionally not created yet',
    ],
    technologies: ['React', 'Frontend', 'UI/UX', 'Vercel'],
    pipeline: [
      { step: '01', label: 'UI Concept' },
      { step: '02', label: 'Frontend Demo' },
      { step: '03', label: 'Vercel Live' },
    ],
    note: 'Demo frontend only — backend has not been created yet.',
    links: { github: null, demo: 'https://kushalai.vercel.app/' },
  },
];
