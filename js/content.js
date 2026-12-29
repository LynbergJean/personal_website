// Everything you are likely to edit lives here.

// Put your public contact address between the quotes to show it in "Reach out".
// While it is empty, that section points to LinkedIn.
const EMAIL = '';

const GH = 'https://github.com/LynbergJean/';

const TYPED = [
  'AI agents that check their own SQL',
  'search that understands thrifted clothes',
  'websites a whole church can use',
  'dashboards that keep teams organized',
];

const JOBS = [
  {
    org: 'Citibank', mark: 'C', color: '#7cb7ff',
    role: 'Role to add', dates: 'Dates to add',
    summary: 'A short summary of this role goes here.',
    points: [],
  },
  {
    org: "NASA L'SPACE", mark: 'N', color: '#ff8a65',
    role: 'CDH Engineer Intern, Mission Concept Academy', dates: 'Dates to add',
    summary: 'Helped design the <b>Command and Data Handling system</b> for a lunar rover mission.',
    points: [
      'Worked in a multi-disciplinary team on the rover mission concept.',
      'Developed software protocols for data transmission and sensor integration, aimed at reliability in simulated extreme environments.',
      'Applied systems engineering principles to meet NASA mission requirements and deadlines.',
    ],
  },
];

// When a project is deployed, put its address in `demo`:
// the "Demo coming soon" label becomes a link.
const PROJECTS = [
  {
    name: 'QueryProof', art: 'query', color: '#7dffa0', repo: 'QueryProof', demo: '',
    text: 'Ask about US air travel in plain English. An agent writes the Oracle SQL, a guard checks it, and it runs read-only.',
    fact: '24 million rows, 140 test questions',
    tags: ['Python', 'SQL', 'Oracle', 'Gemini API', 'Docker'],
  },
  {
    name: 'Employee Management System', art: 'staff', color: '#d9a7ff', repo: 'Employee-management-system', demo: '',
    text: 'Full-stack staff records with a dashboard, department reports and separate permissions for admins and users.',
    fact: 'Rate-limited, token-based login',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB'],
  },
  {
    name: 'FitFindr', art: 'fit', color: '#ff8a65', repo: 'AI-fit-findr', demo: '',
    text: 'A secondhand shopping assistant. It finds thrifted pieces by meaning, then styles them with clothes you already own.',
    fact: 'Reads your wardrobe from photos',
    tags: ['Python', 'Gemini API', 'Pinecone', 'Gradio'],
  },
  {
    name: 'Pinellas Christian Center', art: 'church', color: '#f4dd5b', repo: 'pinellas-christian-center', demo: '',
    text: 'A church announcements site in Haitian Creole and English, with a weekly calendar and a dashboard for leaders.',
    fact: 'Four levels of access, from visitor to admin',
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
