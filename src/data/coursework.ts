/** Certifications, weekly tasks and AI prototypes. Edit this file to update them. */

export interface CourseCertificate {
  number: number;
  title: string;
  issuer: string;
  /** false when the certificate file is not available yet */
  hasCertificate: boolean;
  /** Paste the link of your screen recording here (YouTube, Drive or /files/...). */
  recording: string;
}

/** Google Drive file ids of the screen recordings, by certificate number. */
const recordings: Record<number, string> = {
  1: '1vymLN_gH3429T1dN6C0aWDWYVhFEAWJb',
  2: '1Sfr5STa8lHHWZEaqyVU4JM87s5hS0x77',
  3: '1XRpTaJuQ6T5R5S9U6weSm36GSZiDEGhX',
  4: '1KcLzG_LGfuono6DFRyk2cbsMzeTvTLfs',
  5: '1hlw_J-dQb_DNaHS8Ad8AYhzeuklGID0_',
  6: '1voYLYQHxiTEOBpEAQ2JfyTdF4TGZ1GjA',
  7: '1ArrtgUtR1ZfIKYfg4MlR8vF6FkDPpcFj',
  8: '1SsTwowQaxKWL8k5B70CildwZsvb1yRx2',
  9: '1sw5HAZhW2lVATfDk1BDsd2di5Kbkt8kU',
  10: '1O92tQyzBrO9GGdlurSf7ab15Cxd1Rp9o',
  11: '1eUVcOOGMZtSGtCQSvsn7b9e8fzVTfWFt',
};

const course = (number: number, title: string, hasCertificate = true, issuer = 'IBM SkillsBuild'): CourseCertificate => ({
  number,
  title,
  issuer,
  hasCertificate,
  recording: recordings[number] ? `https://drive.google.com/file/d/${recordings[number]}/view` : '',
});

export const courseCertificates: CourseCertificate[] = [
  course(1, 'AI Fundamentals: Foundations for Understanding AI'),
  course(2, 'AI Fundamentals: Language and Vision in AI'),
  course(3, 'AI Literacy'),
  course(4, 'AI-Enabled Applications for Customer Service'),
  course(5, 'Artificial Intelligence Fundamentals'),
  course(6, 'Craft Precise Prompts for AI Models'),
  course(7, 'Explore Emerging Tech'),
  course(8, 'Generative AI Essentials: Using LLMs to Work with Data'),
  course(9, 'Getting Started with Generative AI'),
  course(10, 'Make Agentic AI Work for You'),
  course(11, 'Retrieval-Augmented Generation for Enhanced AI Outputs'),
  course(12, 'Agentic AI Builder Certification', true, 'Nebius Academy'),
];

export interface TaskLink {
  label: string;
  href: string;
}

export interface TaskEntry {
  date: string;
  title: string;
  text: string;
  links: TaskLink[];
}

export const tasks: TaskEntry[] = [
  {
    date: '30.09.2026',
    title: 'Profile and project idea',
    text: 'CV, LinkedIn, GitHub, this portfolio and the SkillBridge project idea (an AI skill gap finder).',
    links: [
      { label: 'CV', href: '/cv/Anas-Mehmood-CV.docx' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anas-mehmood-1a42b422b' },
      { label: 'GitHub', href: 'https://github.com/mehmoodanas' },
      { label: 'Project idea (PPT)', href: '/files/tasks/project-idea-skillbridge.pptx' },
    ],
  },
  {
    date: '07.10.2026 and 14.10.2026',
    title: 'Job preparation and first certifications',
    text: 'A cover letter for the Accenture bootcamp, and the first IBM courses with certificate and presentation.',
    links: [
      { label: 'Cover letter (PDF)', href: '/files/tasks/cover-letter-accenture.pdf' },
      { label: 'See certifications', href: '#certifications' },
    ],
  },
  {
    date: '21.10.2026',
    title: 'My own AI agent',
    text: 'Job Email Agent: two agents built with n8n, Gmail, Gemini and Telegram that send important job emails to my phone.',
    links: [
      { label: 'GitHub', href: 'https://github.com/mehmoodanas/job-email-agent' },
      { label: 'Presentation', href: '/files/tasks/job-email-agent.pptx' },
    ],
  },
  {
    date: '04.11.2026',
    title: 'AI agency',
    text: 'My SEO and AEO agency, now built as Quillbeam, with two earlier prototypes: TalentBridge AI (HR) and LocalLift AI.',
    links: [
      { label: 'Quillbeam website', href: 'https://quillbeam.aeo-agency-os.workers.dev' },
      { label: 'Quillbeam plan', href: '/files/tasks/quillbeam-plan.pdf' },
      { label: 'Quillbeam slides', href: '/files/tasks/quillbeam-presentation.pptx' },
      { label: 'Quillbeam agent log (Sheet)', href: 'https://docs.google.com/spreadsheets/d/1FmWIdQkCm0qk7s3nLGv-9OUxMWJFDd7Z9Kcj4JPMqxA/edit' },
      { label: 'Quillbeam website video', href: 'https://drive.google.com/file/d/1oNM8f0GCGOXPjNPoIKuaiOr-7Vlo_rTm/view' },
      { label: 'Quillbeam dashboard video', href: 'https://drive.google.com/file/d/1S-douiCSniEbcR-yJr6b_Q6LS67WlfVn/view' },
      { label: 'TalentBridge plan', href: '/files/tasks/talentbridge-plan.pdf' },
      { label: 'TalentBridge slides', href: '/files/tasks/talentbridge-presentation.pptx' },
      { label: 'LocalLift plan', href: '/files/tasks/locallift-plan.pdf' },
      { label: 'LocalLift slides', href: '/files/tasks/locallift-presentation.pptx' },
    ],
  },
  {
    date: '04.11.2026',
    title: 'Python basics',
    text: 'Operators, conditions, loops and functions, submitted as one PDF.',
    links: [{ label: 'Python Basics (PDF)', href: '/files/tasks/python-basics.pdf' }],
  },
  {
    date: '25.11.2026',
    title: 'Agency demo, menu app and portfolio',
    text: 'Live agency website, a menu-driven Python app with 23 tasks and PDF export, and this updated portfolio.',
    links: [
      { label: 'Quillbeam (live)', href: 'https://quillbeam.aeo-agency-os.workers.dev' },
      { label: 'TalentBridge dashboard', href: 'https://mehmoodanas.github.io/talentbridge-ai-hr-agency/' },
      { label: 'Menu app code', href: '/files/tasks/menu_app.py' },
      { label: 'PDF helper code', href: '/files/tasks/pdf_template.py' },
      { label: 'Sample results (PDF)', href: '/files/tasks/menu-app-results.pdf' },
    ],
  },
  {
    date: '02.12.2026',
    title: 'Presentations and prototypes',
    text: 'All course presentations and all prototypes on this page, with video recordings of the 11 IBM course presentations.',
    links: [
      { label: 'Presentations and videos', href: '#certifications' },
      { label: 'Prototypes', href: '#projects' },
    ],
  },
];

export interface Prototype {
  title: string;
  text: string;
  links: TaskLink[];
}

export const agency = {
  title: 'Quillbeam',
  text: 'An SEO and AEO agency with a public website, a client portal and a team dashboard. Seven software agents follow fixed rules to do research, follow-ups and reports, and a weekly report is emailed to me.',
  chips: ['Next.js', 'Supabase', 'Netlify', '7 agents', '48 languages'],
  links: [
    { label: 'Open the live website', href: 'https://quillbeam.aeo-agency-os.workers.dev' },
    { label: 'GitHub overview', href: 'https://github.com/mehmoodanas/quillbeam-overview' },
    { label: 'Agency plan (PDF)', href: '/files/tasks/quillbeam-plan.pdf' },
    { label: 'Slides', href: '/files/tasks/quillbeam-presentation.pptx' },
    { label: 'Agent log (Google Sheet)', href: 'https://docs.google.com/spreadsheets/d/1FmWIdQkCm0qk7s3nLGv-9OUxMWJFDd7Z9Kcj4JPMqxA/edit' },
    { label: 'Website video', href: 'https://drive.google.com/file/d/1oNM8f0GCGOXPjNPoIKuaiOr-7Vlo_rTm/view' },
    { label: 'Dashboard video', href: 'https://drive.google.com/file/d/1S-douiCSniEbcR-yJr6b_Q6LS67WlfVn/view' },
  ],
};

export const prototypes: Prototype[] = [
  {
    title: 'TalentBridge AI',
    text: 'An HR agency run by AI agents, with a live dashboard, a Google Sheet ledger, a daily brief and automated tests.',
    links: [
      { label: 'Live demo', href: 'https://mehmoodanas.github.io/talentbridge-ai-hr-agency/' },
      { label: 'GitHub', href: 'https://github.com/mehmoodanas/talentbridge-ai-hr-agency' },
    ],
  },
  {
    title: 'LocalLift AI',
    text: 'An SEO and AEO agency for local businesses, run by 8 AI employees with a project manager ledger and daily brief.',
    links: [
      { label: 'GitHub', href: 'https://github.com/mehmoodanas/locallift-ai-agency' },
      { label: 'Slides', href: '/files/tasks/locallift-presentation.pptx' },
    ],
  },
  {
    title: 'Job Email Agent',
    text: 'Two AI agents that read my job emails and send the important ones to Telegram (n8n, Gmail, Google Gemini).',
    links: [
      { label: 'GitHub', href: 'https://github.com/mehmoodanas/job-email-agent' },
      { label: 'Slides', href: '/files/tasks/job-email-agent.pptx' },
    ],
  },
  {
    title: 'SkillBridge (project idea)',
    text: 'An AI skill gap finder: it compares your skills with a job and shows what to learn next.',
    links: [{ label: 'Presentation', href: '/files/tasks/project-idea-skillbridge.pptx' }],
  },
];
