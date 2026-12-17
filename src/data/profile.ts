// Edit this file to update text, dates, skills and certificates.
export const profile = {
  name: 'B. Preethi',
  location: 'Bengaluru, Karnataka, India',
  email: 'preethi.b268@gmail.com',
  github: 'https://github.com/preethib268',
  linkedin: 'https://linkedin.com/in/preethi-b-076062376/',
  resume: '/docs/Preethi_B_Resume.pdf',
}

export const skills: [string, string[]][] = [
  ['Programming', ['Python', 'Java', 'C++', 'PHP']],
  ['Databases', ['MySQL', 'SQL fundamentals', 'CRUD operations']],
  ['Data & Reporting', ['Microsoft Excel', 'Power BI', 'Amazon QuickSight', 'Structured data analysis', 'Data cleaning', 'ETL concepts']],
  ['Cloud & AI', ['AWS S3', 'Cloud workflow concepts', 'AI/ML fundamentals', 'Natural Language Processing', 'Gemini API']],
  ['APIs & Testing', ['REST APIs', 'Postman', 'API testing', 'Data adapters']],
  ['Frameworks & Web', ['Streamlit', 'Gradio', 'Flask', 'HTML5', 'CSS3', 'JavaScript']],
]

export const experience = [
  { when: 'Nov 2026 – Present', role: 'Data Onboarding Intern', org: 'Centre of Data for Public Good (CDPG), IISc, Bengaluru', points: [
    'Analyse APIs and data adapters using Python and Excel to support onboarding of datasets onto the data platform.',
    'Test and verify API requests and responses with Postman, identifying issues and documenting findings.',
    'Apply data analysis and validation steps to check data quality before onboarding.'] },
  { when: 'Sep – Oct 2025', role: 'AI and Cloud Technology Intern', org: 'Edunet Foundation (Virtual)', points: [
    'Worked on AI use cases involving machine learning concepts and automation workflows.',
    'Explored cloud-based tools and AI deployment foundations.',
    'Built the AI Resume Builder project.',
    'Completed a six-week IBM-certified AI and Cloud Fundamentals program.'] },
  { when: 'Apr – May 2025 · 250 hours', role: 'Data Analytics Intern', org: 'Shellkode, Bengaluru', points: [
    'Organized structured datasets in AWS S3.',
    'Created interactive dashboards using Amazon QuickSight.',
    'Applied ETL steps to prepare and transform data.'] },
]

export const education = [
  { title: 'Bachelor of Computer Applications (BCA)', place: 'CHRIST (Deemed to be University), Bengaluru', mark: '2024–2027' },
  { title: 'Senior Secondary · Class XII', place: 'Vedantha PU College', mark: '85.30%' },
  { title: 'Secondary · Class X', place: 'Ravindra Bharathi Global School, CBSE', mark: '69.00%' },
]

// To add a certificate: put its image in public/img/ and add a line to a group.
export type Cert = { title: string; detail: string; image: string; w: number; h: number; verify?: string }
export const certificateGroups: [string, Cert[]][] = [
  ['Internship', [
    { title: 'Data and Analytics Internship Completion', detail: 'Shellkode Private Limited · dated 07-05-2025 · 250 hours', image: '/img/cert-shellkode.webp', w: 1100, h: 1424 },
  ]],
  ["AI and data", [
    { title: "Generative AI Essentials: Using LLMs to Work with Data", detail: "IBM SkillsBuild \u00b7 26 Sep 2026", image: '/img/cert-genai.webp', w: 1400, h: 1082, verify: 'https://www.credly.com/go/8AoqelWc' },
    { title: "Artificial Intelligence Fundamentals", detail: "IBM SkillsBuild \u00b7 23 Sep 2025", image: '/img/cert-ibm-ai.webp', w: 1400, h: 1082, verify: 'https://www.credly.com/badges/b3a05c18-74d5-407b-9a43-c2122cf0236a' },
    { title: "Data Analytics Job Simulation", detail: "Deloitte, issued by Forage \u00b7 1 Aug 2025", image: '/img/cert-deloitte.webp', w: 1400, h: 1038 },
    { title: "Business Analytics with Excel", detail: "Simplilearn SkillUp \u00b7 5 Mar 2025", image: '/img/cert-excel.webp', w: 800, h: 570 },
    { title: "Introduction to Large Language Models", detail: "IBM SkillsBuild digital sticker", image: '/img/cert-ibm-llm.webp', w: 1400, h: 1400 },
    { title: "Classifying Data Using IBM Granite", detail: "IBM SkillsBuild digital sticker", image: '/img/cert-ibm-classify.webp', w: 1400, h: 1400 },
    { title: "Summarizing Data Using IBM Granite", detail: "IBM SkillsBuild digital sticker", image: '/img/cert-ibm-summarize.webp', w: 1400, h: 1400 },
  ]],
  ["Cloud and Claude", [
    { title: "Cloud Computing 101", detail: "AWS Educate training badge", image: '/img/cert-aws-cloud101.webp', w: 601, h: 601 },
    { title: "Getting Started with Storage", detail: "AWS Educate training badge", image: '/img/cert-aws-storage.webp', w: 601, h: 601 },
    { title: "Claude Code in Action", detail: "Anthropic \u00b7 19 May 2026", image: '/img/cert-claude-code-action.webp', w: 1400, h: 1082, verify: 'https://verify.skilljar.com/c/to7jczyakeie' },
    { title: "Introduction to Claude Cowork", detail: "Anthropic \u00b7 14 May 2026", image: '/img/cert-claude-cowork.webp', w: 1400, h: 1082 },
    { title: "Claude Code 101", detail: "Anthropic \u00b7 9 May 2026", image: '/img/cert-claude-code-101.webp', w: 1400, h: 1082 },
    { title: "Claude 101", detail: "Anthropic \u00b7 8 May 2026", image: '/img/cert-claude-101.webp', w: 1400, h: 1082 },
  ]],
  ["Programming, web and business", [
    { title: "PL/SQL 101", detail: "Infosys Springboard \u00b7 27 Nov 2025", image: '/img/cert-plsql.webp', w: 1400, h: 990 },
    { title: "Learning Full Stack Development", detail: "Infosys Springboard \u00b7 24 Jan 2025", image: '/img/cert-fullstack.webp', w: 1400, h: 990 },
    { title: "C++ Programming Course", detail: "Infosys Springboard \u00b7 20 Oct 2024", image: '/img/cert-cpp.webp', w: 1400, h: 990 },
    { title: "Web Fundamentals: Cascading Style Sheets for Web Pages", detail: "Infosys Springboard \u00b7 24 Sep 2024", image: '/img/cert-css.webp', w: 1400, h: 990 },
    { title: "E-Business (Elite)", detail: "NPTEL, IIT Kharagpur \u00b7 Jul\u2013Oct 2025 \u00b7 12 weeks", image: '/img/cert-ebusiness.webp', w: 1400, h: 1003 },
  ]],
]

/** Listed on the resume, with no certificate file yet. */
export const otherCertificates = [
  'AWS Educate: Cloud Foundations and Data Analytics',
  'AI and Cloud Fundamentals (IBM-certified, through Edunet Foundation)',
  'Microsoft Fabric',
  'Power BI',
]

export const activities = ['Volunteer, National IT Fest', 'Member, Vizerion Record Club']
export const languages = ['English', 'Hindi', 'Kannada', 'Tamil']
