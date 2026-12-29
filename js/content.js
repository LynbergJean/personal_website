// Everything you are likely to edit lives here.

// Put your public contact address between the quotes to show it in "Reach out".
// While it is empty, that section points to LinkedIn.
const EMAIL = '';

const GH = 'https://github.com/LynbergJean/';

// Put your resume PDF in the site folder and its file name here, such as 'resume.pdf',
// to add a Resume button at the top.
const RESUME = '';

// The quick summary beside your photo. The certifications row fills itself in from STUDY.
const FACTS = [
  { label: 'Experience', text: "NASA L'SPACE, CDH Engineer Intern", href: '#experience' },
  { label: 'Education', text: 'Computer Science graduate, University of South Florida', href: '#study' },
  { label: 'Built', text: 'An AI agent that answers questions over 24 million rows', href: '#projects' },
];

// `hidden: true` keeps an entry off the site until its details are ready.
const JOBS = [
  {
    org: 'Citibank', mark: 'C', color: '#7cb7ff',
    role: '', dates: '', hidden: true,
    summary: '',
    points: [],
  },
  {
    org: "NASA L'SPACE", mark: 'N', color: '#ff8a65',
    role: 'CDH Engineer Intern, Mission Concept Academy', dates: '',
    summary: 'Helped design the <b>Command and Data Handling system</b> for a lunar rover mission.',
    points: [
      'Worked in a multi-disciplinary team on the rover mission concept.',
      'Developed software protocols for data transmission and sensor integration, aimed at reliability in simulated extreme environments.',
      'Applied systems engineering principles to meet NASA mission requirements and deadlines.',
    ],
  },
];

// The first project gets the large card. When one is deployed, put its address in `demo` to add a Live demo link.
const PROJECTS = [
  {
    name: 'QueryProof', color: '#7dffa0', repo: 'QueryProof', demo: '',
    text: 'Ask a question about US air travel in plain English and get an answer backed by real government data, with the SQL shown.',
    points: [
      '<b>24 million rows in 21 tables</b> of 2025 flights, fares, fleets and weather, loaded into Oracle.',
      '<b>Model-written SQL is never trusted.</b> A guard checks it against an allow-list, then it runs on a read-only account.',
      '<b>Measured, not guessed.</b> A suite of 140 test questions includes vague, unanswerable and hostile ones. Search finds 93% of the reference topics a question needs across all 21 tables.',
    ],
    flow: ['Question', 'Search the data guide', 'Agent writes SQL', 'Guard checks it', 'Oracle, read-only', 'Answer with its SQL'],
    tags: ['Python', 'SQL', 'Oracle', 'Gemini API', 'Docker'],
  },
  {
    name: 'Employee Management System', art: 'staff', color: '#d9a7ff', repo: 'Employee-management-system', demo: '',
    text: 'A full-stack app for staff records, with a dashboard and department reports.',
    points: [
      'Admins can edit and users can only read, enforced with signed login tokens.',
      'Terraform deploys the API to AWS Lambda, with MongoDB on EC2.',
      'Rate limits slow down password guessing. Both ends have tests.',
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'AWS', 'Terraform'],
  },
  {
    name: 'FitFindr', art: 'fit', color: '#ff8a65', repo: 'AI-fit-findr', demo: '',
    text: 'A shopping assistant that finds secondhand clothes and styles them with what you own.',
    points: [
      'Semantic search finds pieces by meaning, not exact words.',
      'Reads your wardrobe from photos and tags each item.',
      'Warns you when a new piece is too close to one you have.',
    ],
    tags: ['Python', 'Gemini API', 'Pinecone', 'Gradio'],
  },
  {
    name: 'Pinellas Christian Center', art: 'church', color: '#f4dd5b', repo: 'pinellas-christian-center', demo: '',
    text: 'A church site for announcements and a weekly calendar, in Haitian Creole and English.',
    points: [
      'Leaders post and approve updates from their own dashboard.',
      'Four access levels, enforced by the database itself.',
      'Large text and buttons, because many members read on phones.',
    ],
    tags: ['Next.js', 'Supabase', 'PostgreSQL'],
  },
];

const SKILLS = {
  'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C', 'C++'],
  'Frameworks': ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Flask', 'Spring Boot'],
  'AI and data': ['PyTorch', 'Gemini API', 'Pinecone', 'PostgreSQL', 'MongoDB', 'Oracle', 'Supabase'],
  'Cloud and DevOps': ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
  'Tools': ['Git', 'Jira', 'Postman', 'Swagger'],
};

const STUDY = [
  { title: 'University of South Florida', kind: 'Education', color: '#7dffa0', text: 'B.S. in Computer Science, minor in Mathematics' },
  { title: 'AWS Cloud Institute', kind: 'Education', color: '#7dffa0', text: 'Cloud computing certification program' },
  { title: 'AWS Certified Solutions Architect', kind: 'Certification', color: '#7cb7ff', text: 'Amazon Web Services, July 2026' },
  { title: 'AWS Certified Cloud Practitioner', kind: 'Certification', color: '#7cb7ff', text: 'Amazon Web Services, 2025' },
];
