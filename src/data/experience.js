export const engineeringDisciplines = [
  {
    id: 'ml-eng',
    title: 'Machine Learning Engineering',
    subtitle: 'Data to Ensemble Evaluation',
    accent: '#8b5cf6',
    summary: 'Repeatable tabular ML workflows emphasizing cross-validation, hyperparameter search, and objective comparison.',
    layers: ['Raw Dataset', 'EDA & Preprocessing', '5-Fold CV & Search', 'Voting / Stacking', 'Evaluation Metrics'],
    codeSnippet: `# Structured evaluation flow (MEOW pattern)
cv_scores = cross_val_score(pipeline, X_train, y_train, cv=5)
search = RandomizedSearchCV(model, param_grid, cv=5, random_state=42)
ensemble = StackingClassifier(estimators=base_models, final_estimator=meta)`,
  },
  {
    id: 'backend-api',
    title: 'Backend & API Architecture',
    subtitle: 'FastAPI, Auth & Validation',
    accent: '#3b82f6',
    summary: 'Clean REST contracts, schema validation with Pydantic, JWT route protection, and modular routers.',
    layers: ['HTTP Request', 'CORS & Schema Check', 'JWT Guard', 'Service Handler', 'JSON Response'],
    codeSnippet: `@router.post("/notes", response_model=NoteOut)
def create_note(payload: NoteIn, user=Depends(get_current_user), db=Depends(get_db)):
    return note_service.create(db=db, owner_id=user.id, data=payload)`,
  },
  {
    id: 'ai-agents',
    title: 'AI Agent Development',
    subtitle: 'Multi-Step Research Pipelines',
    accent: '#22d3ee',
    summary: 'Decomposing open-ended tasks into reliable discovery, inspection, extraction, and synthesis stages.',
    layers: ['Target Brief', 'Tavily Discovery', 'Site & Signal Check', 'LLM Extraction', 'Structured Output'],
    codeSnippet: `async def run_agent_pipeline(query: str):
    sources = await discover_sources(query)
    signals = await inspect_digital_presence(sources)
    return await synthesize_intelligence(signals)`,
  },
  {
    id: 'database',
    title: 'Database Design',
    subtitle: 'Relational & Vector Foundations',
    accent: '#06b6d4',
    summary: 'Modeling structured records in PostgreSQL via SQLAlchemy while exploring Redis caching and pgvector.',
    layers: ['Entities & Keys', 'SQLAlchemy Models', 'PostgreSQL Storage', 'Caching (Redis)', 'Vector Index (pgvector)'],
    codeSnippet: `class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)`,
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    subtitle: 'Identity & Deployment Workflows',
    accent: '#818cf8',
    summary: 'Exploring managed auth, environment-driven configuration, and deployment across AWS, Railway, and Vercel.',
    layers: ['Env Config', 'GitHub Repo', 'API Host (Railway)', 'Frontend (Vercel)', 'Auth (Cognito / AWS)'],
    codeSnippet: `# Environment-driven config — zero hardcoded secrets
SMTP_HOST=os.getenv("SMTP_HOST")
SMTP_PORT=int(os.getenv("SMTP_PORT", "587"))
RECIPIENT=os.getenv("CONTACT_RECIPIENT_EMAIL")`,
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Product Development',
    subtitle: 'UI to Persistent Systems',
    accent: '#60a5fa',
    summary: 'Connecting responsive React interfaces with typed backend APIs to deliver usable end-to-end products.',
    layers: ['React UI', 'State & Hooks', 'REST Integration', 'FastAPI Logic', 'Persistent Store'],
    codeSnippet: `const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});`,
  },
];

export const productExperience = [
  {
    id: 'arthirmus',
    name: 'Arthirmus',
    roleLabel: 'Co-Founder · Studio Website Builder',
    url: 'https://www.arthirmus.in/',
    description:
      'AI engineering & software studio (4 founders, 34 projects, 5 flagship systems) specializing in agentic AI, intelligent data systems, workflow automation, and custom software. I also designed and built the live arthirmus.in website.',
    areas: [
      'AI Applications & Agentic Systems',
      'Intelligent Data Systems',
      'Workflow Automation',
      'Custom Software & Studio Website',
    ],
    note: 'Live studio site: https://www.arthirmus.in/',
  },
  {
    id: 'sahayak',
    name: 'ShikshaSahayak',
    roleLabel: 'Flagship Platform · Arthirmus',
    url: 'https://www.arthirmus.in/work/shikshasahayak',
    description:
      'Educational support platform under Arthirmus helping students discover scholarships based on eligibility, deadlines, and required documents (FastAPI, SQLAlchemy, SQLite, HTML/CSS/JS).',
    areas: ['Eligibility matching', 'Deadline & document tracking', 'FastAPI + SQLite backend'],
    note: 'Featured flagship build on arthirmus.in.',
  },
];

export const leadership = {
  role: 'AWS Student Builder Group Lead',
  disclaimer: 'Student community leadership role at RMDSTIC, Pune — not professional employment at AWS.',
  institution: 'Rasiklal M. Dhariwal Sinhgad Technical Institute (RMDSTIC), Pune',
  groupUrl:
    'https://www.meetup.com/aws-sbg-at-rasiklal-m-dhariwal-sinhgad-technical-inst-campus/',
  facultyCoordinator: 'Ms. Shreya Duvvada',
  hod: 'Dr. Manisha Desai',
  summary:
    'Leading the campus AWS Student Builder Group at RMDSTIC, Pune — building a student-driven cloud community, coordinating five functional departments, and running hands-on events, guest sessions, and campus collaborations.',
  highlights: [
    { label: 'WhatsApp Community', value: '350+', detail: 'Student members engaged' },
    { label: 'Launch Turnout', value: '100+', detail: 'Reported attendees on ground' },
    { label: 'Departments', value: '5', detail: 'Core & functional student teams' },
    { label: 'Collaborations', value: 'Campus', detail: 'Including Hult Prize coordination' },
  ],
  responsibilities: [
    'Building a technical student community',
    'Recruiting and coordinating team members',
    'Managing core team responsibilities',
    'Organizing technical events, workshops, and guest lectures',
    'Driving student engagement and technical awareness',
    'Collaborating with other student organizations (including Hult Prize)',
    'Community communication and promotion',
  ],
  departments: [
    { name: 'Technical', head: 'Vishal Thakur', count: 9 },
    { name: 'Events & Ops', head: 'Labhansh Choudhary', count: 9 },
    { name: 'Media', head: 'Parth Sune', count: 10 },
    { name: 'Sponsorship & PR', head: 'Shantanu Holey', count: 4 },
    { name: 'Documentation', head: 'Aish Pal', count: 2 },
  ],
  // Expandable event log: append new event objects here as more events happen.
  events: [
    {
      id: 'getting-started-with-cloud',
      code: 'EV-01',
      tag: 'Official Inauguration',
      title: 'Getting Started with Cloud',
      date: '9 December',
      time: '2:00 PM – 4:00 PM IST',
      mode: 'In-Person',
      location: 'Activity Hall, RMDSTIC, Warje, Pune',
      speaker: 'Mr. Ameya Vaidya',
      attendees: '100+ attendees',
      registerNote: '70 named entries recorded in attendance registers',
      summary:
        'Official inauguration of the AWS Student Builder Group at RMDSTIC — opening with a traditional lamp-lighting ceremony, Principal’s address, guest session on cloud fundamentals & real-world AWS applications, interactive games, quiz, and networking.',
      highlights: [
        'Traditional lamp-lighting ceremony & Principal’s address',
        'Guest lecture by Mr. Ameya Vaidya: cloud fundamentals, AWS & real-world apps',
        '100+ reported attendees on ground',
        'Interactive games & cloud quiz — Red Bull for top 10, special gifts for top 3',
        'AWS Builder Center introduction & team-led closing remarks',
      ],
      meetupUrl:
        'https://www.meetup.com/aws-sbg-at-rasiklal-m-dhariwal-sinhgad-technical-inst-campus/events/317701212/',
      accent: '#A65E4F',
    },
  ],
  inauguration: {
    event: 'Getting Started with Cloud',
    subtitle: 'Official AWS Student Builder Group Inauguration (@aws.sbg.rmdssoe)',
    organizer: 'AWS SBG at Rasiklal M Dhariwal Sinhgad Technical Inst Campus',
    date: '9 December',
    time: '2:00 PM – 4:00 PM IST',
    mode: 'In-Person',
    location: 'Activity Hall, RMDSTIC, Warje, Pune',
    guestSpeaker: 'Mr. Ameya Vaidya',
    attendees: '100+ attendees',
    meetupUrl:
      'https://www.meetup.com/aws-sbg-at-rasiklal-m-dhariwal-sinhgad-technical-inst-campus/events/317701212/',
    groupUrl:
      'https://www.meetup.com/aws-sbg-at-rasiklal-m-dhariwal-sinhgad-technical-inst-campus/',
  },
  communityNodes: [
    { id: 'lead', label: 'AWS SBG Lead', x: 50, y: 48, group: 'core', r: 22 },
    { id: 'core', label: 'Core Team', x: 26, y: 28, group: 'team', r: 16 },
    { id: 'func', label: 'Functional Teams', x: 74, y: 28, group: 'team', r: 16 },
    { id: 'wa', label: '350+ Community', x: 20, y: 66, group: 'community', r: 18 },
    { id: 'events', label: 'Workshops & Lectures', x: 50, y: 18, group: 'event', r: 15 },
    { id: 'inaug', label: 'Inauguration (100+)', x: 80, y: 66, group: 'event', r: 17 },
    { id: 'hult', label: 'Hult Prize Collab', x: 50, y: 82, group: 'collab', r: 15 },
  ],
  communityEdges: [
    ['lead', 'core'],
    ['lead', 'func'],
    ['lead', 'wa'],
    ['lead', 'events'],
    ['lead', 'inaug'],
    ['lead', 'hult'],
    ['core', 'events'],
    ['func', 'inaug'],
    ['wa', 'events'],
    ['wa', 'inaug'],
    ['core', 'hult'],
    ['func', 'wa'],
  ],
};
