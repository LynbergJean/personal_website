// Everything you are likely to edit lives here.

// Put your public contact address between the quotes to show it in "Reach out".
// While it is empty, that section points to LinkedIn.
const EMAIL = 'lynberg281@gmail.com';

const GH = 'https://github.com/LynbergJean/';

// Put your resume PDF in the site folder and its file name here, such as 'resume.pdf',
// to add a Resume button at the top.
const RESUME = 'lynberg-jean-resume.pdf';

// The quick summary beside your photo. The certifications row fills itself in from STUDY.
const FACTS = [
  { label: 'Built', text: 'QueryProof, an AI agent that writes and checks SQL', href: '#projects' },
  { label: 'Experience', text: 'Citibank, Gen AI Software Engineer working in Java and Spring Boot', href: '#experience' },
  { label: 'Education', text: 'Computer Science graduate, University of South Florida', href: '#study' },
];

// What I build with LLMs. Each one links to the project that shows it.
const AI_WORK = [
  { title: 'Agents and tool calling', project: 'QueryProof', page: 'queryproof.html', text: 'A LangGraph agent writes SQL, calls tools to run it and fixes its own errors. By default, a person approves each query first.' },
  { title: 'Evals', project: 'QueryProof', page: 'queryproof.html', text: 'A set of 140 test questions, graded on the data that comes back. Every run is saved, so I can see what each change did.' },
  { title: 'Retrieval', project: 'FitFindr', page: 'fitfindr.html', text: 'Embeddings and Pinecone find clothes by meaning, with price and size as strict filters.' },
  { title: 'Guardrails', project: 'QueryProof', page: 'queryproof.html', text: 'A separate model screens every message for prompt injection. It stopped 20 of 20 test attacks, and if it fails, the message is blocked.' },
  { title: 'Cost and speed', project: 'QueryProof', page: 'queryproof.html', text: 'A small model picks which of five models should answer. That cut cost by 31% and time by almost half, for two fewer right answers out of 41.' },
  { title: 'Structured output', project: 'FitFindr', page: 'fitfindr.html', text: 'The model answers in JSON and the server checks every item, so the outfit planner can only use clothes you own.' },
];

// `hidden: true` keeps an entry off the site until its details are ready.
const JOBS = [
  {
    org: 'Citibank', mark: 'C', color: '#7cb7ff',
    role: 'Gen AI Software Engineer, Java and Spring Boot', dates: 'Aug 2026 to present',
    summary: "I build and maintain <b>Java and Spring Boot</b> services that help the bank prepare the reports it files with <b>government regulators</b>.",
    points: [
      "<b>Built an automated check</b> that scans the database for items that still need to be set up and emails the list to the team. It saves an estimated 3 to 5 hours of manual checking.",
      '<b>Cut local restart time by more than 60%,</b> from 55 seconds to under 20, by creating a Spring Boot library that two services now use.',
      '<b>Built a reusable feature that creates report forms from a settings file.</b> Developers put a SQL query in a YAML file and it builds the form and its dropdown lists, with no new Java code. It also replaced an older custom-built feature, which cut tech debt, and it now covers 9 forms and 37 report tabs.',
      "<b>Updated 152 outdated dependencies and cut one service's list by 45%.</b> Some updates stopped the app from starting, so I fixed those to keep the service running.",
      '<b>Led a framework upgrade with an AI coding agent,</b> checking more than 1,500 tests for new failures.',
    ],
    tags: ['Java', 'Spring Boot', 'SQL', 'YAML'],
  },
  {
    org: "NASA L'SPACE", mark: 'N', color: '#ff8a65',
    role: 'CDH Engineer Intern, Mission Concept Academy', dates: 'Summer 2026',
    summary: 'Helped design the <b>Command and Data Handling system</b> for a lunar rover mission.',
    points: [
      'Worked in a multi-disciplinary team on the rover mission concept.',
      'Developed software protocols for data transmission and sensor integration, aimed at reliability in simulated extreme environments.',
      'Applied systems engineering principles to meet NASA mission requirements and deadlines.',
    ],
  },
];

// A project shows its `image`, or a drawing named in `art`. `size` is the image's width and height. When one is deployed, put its address in `demo` to add a Live demo link.
// `page` adds a case study button.
const PROJECTS = [
  {
    name: 'QueryProof', color: '#7dffa0', repo: 'QueryProof', demo: 'https://13-219-149-188.sslip.io', page: 'queryproof.html',
    image: 'img/queryproof-approve.jpg', alt: 'QueryProof showing the SQL it wrote and waiting for approval before running it',
    text: 'Ask about 7 million US flights in plain English. It writes the SQL, shows it to you before it runs, and answers.',
    stats: [['39 of 41', 'test questions right'], ['20 of 20', 'test attacks stopped'], ['31%', 'cheaper with model routing'], ['527', 'automated tests']],
    points: [
      '<b>A real agent, not a prompt.</b> It calls tools, recovers from errors and waits for a person to approve its SQL.',
      '<b>Safe by design.</b> The database, not the prompt, decides which tables each person can reach.',
      '<b>Measured, not guessed.</b> Saved test runs showed my first model router cost more and scored lower, so I fixed it.',
      '<b>Built solo, end to end:</b> agent, evals, backend, security and frontend.',
    ],
    tags: ['Python', 'LangGraph', 'LangChain', 'Gemini API', 'Tool calling', 'RAG', 'Evals', 'Guardrails', 'SQL', 'FastAPI', 'Oracle', 'MongoDB', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
  },
  {
    name: 'FitFindr', color: '#ff8a65', repo: 'AI-fit-findr', demo: 'https://fitfindr.13-219-149-188.sslip.io', page: 'fitfindr.html',
    image: 'img/fitfindr-outfits.jpg', size: [1320, 1090], alt: 'FitFindr suggesting outfits for a job interview, made only of pieces in the closet',
    text: "Search secondhand clothes in plain English, then get outfits built only from what's in your closet.",
    stats: [['377', 'listings with real photos'], ['30 of 30', 'occasion checks right'], ['0.1 s', 'search startup, was 5.9'], ['73', 'behavior tests']],
    points: [
      '<b>The outfit planner can\'t invent clothes.</b> The AI picks outfit pieces by number, and the server drops any that aren\'t in your closet.',
      '<b>Safe to leave public.</b> It refuses off-topic requests, caps AI use, and deletes your photos when you leave.',
      '<b>Grew from a course starter kit.</b> I wrote the semantic search, rewrote the agent and put it online.',
    ],
    tags: ['Python', 'Gemini API', 'Pinecone', 'Embeddings', 'Tool calling', 'Structured output', 'Gradio', 'Docker', 'AWS'],
  },
  {
    name: 'Employee Management System', color: '#d9a7ff', repo: 'Employee-management-system', demo: 'https://ems.13-219-149-188.sslip.io', page: 'ems.html',
    image: 'img/ems-team.jpg', size: [1501, 1001], alt: 'The Team page, where an admin switches five permissions on or off for each person',
    text: 'An employee directory where each company gets a private workspace and decides exactly what every person can do.',
    stats: [['150', 'backend tests'], ['96%', 'of backend code tested'], ['59', 'access and privacy tests'], ['5', 'permissions per person']],
    points: [
      '<b>Built solo:</b> backend, frontend, security and deployment to AWS.',
      '<b>Access checked on every request.</b> Remove a permission and it stops working on the next click.',
      '<b>Moved from AWS Lambda to Docker</b> on EC2 after serverless weakened the login limits I had tested.',
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'Docker', 'AWS', 'Terraform'],
  },
  {
    name: 'Pinellas Christian Center', color: '#f4dd5b', repo: 'pinellas-christian-center', demo: 'https://pinellas-christian-center.netlify.app', page: 'church.html',
    image: 'img/church-home.jpg', size: [1338, 735], alt: 'The church home page, with a button to switch between Haitian Creole and English',
    text: 'A church website in English and Haitian Creole that a pastor can run without a developer.',
    stats: [['4', 'access levels'], ['54', 'permission tests'], ['79', 'unit tests'], ['2', 'languages']],
    points: [
      '<b>Led the project.</b> I set the requirements, chose the technology and worked with a second developer.',
      '<b>Rules live in the database,</b> so skipping the website doesn\'t get around them.',
      '<b>Built with AI, checked by tests.</b> Claude Code wrote most of the code, and I approved every live database change.',
    ],
    tags: ['Next.js', 'TypeScript', 'React', 'Supabase', 'PostgreSQL'],
  },
];

const SKILLS = {
  'LLM engineering': ['Tool calling', 'RAG', 'Embeddings', 'Evals', 'Guardrails', 'Structured output'],
  'AI tools': ['Gemini API', 'LangGraph', 'LangChain', 'Pinecone', 'PyTorch'],
  'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C', 'C++'],
  'Frameworks': ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Flask', 'Spring Boot'],
  'Databases': ['PostgreSQL', 'MongoDB', 'Oracle', 'Supabase'],
  'Cloud and DevOps': ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD'],
  'Tools': ['Git', 'Jira', 'Postman', 'Swagger'],
};

// Skills used outside the projects and jobs above, with where they were used.
const SKILL_NOTES = {
  'C': { text: 'my data structures and operating systems classes at USF', href: '#study' },
  'C++': { text: 'my data structures and operating systems classes at USF', href: '#study' },
};

// Extra words that find things in search, for names people type that aren't in the title.
const SEARCH_WORDS = {
  '#ai-work': 'llm llms ai genai gen ai large language models artificial intelligence agents agentic rag evals guardrails prompt',
  '#projects': 'work portfolio apps demo',
  '#experience': 'jobs work career citi citibank nasa java spring boot',
  '#skills': 'tech stack tools languages',
  '#study': 'usf university degree school college bs computer science',
  '#certs': 'aws certified certificates',
  '#contact': 'email hire message reach out linkedin',
  'QueryProof': 'llm llms ai agent agents agentic genai text-to-sql text2sql query proof flights chatbot',
  'FitFindr': 'llm llms ai agent agents genai shopping fit finder fashion clothes semantic vector search',
  'Employee Management System': 'ems staff directory full stack fullstack',
  'Pinellas Christian Center': 'church website full stack fullstack',
  'Citibank': 'citi bank genai gen ai java spring boot sql backend',
  "NASA L'SPACE": 'lspace rover',
};

const STUDY = [
  { title: 'University of South Florida', kind: 'Education', color: '#7dffa0', text: 'B.S. in Computer Science, minor in Mathematics' },
  { title: 'AWS Cloud Institute', kind: 'Education', color: '#7dffa0', text: 'Cloud computing certification program' },
  { title: 'AWS Certified Solutions Architect', kind: 'Certification', color: '#7cb7ff', text: 'Amazon Web Services, 2026' },
  { title: 'AWS Certified Cloud Practitioner', kind: 'Certification', color: '#7cb7ff', text: 'Amazon Web Services, 2025' },
];
