export type Shot = { src: string; alt: string; caption: string; w: number; h: number }
export type Project = {
  slug: string; name: string; subtitle: string; tech: string[]; summary: string
  overview: string; problem: string; solution: string; features: string[]; steps: [string, string][]
  note?: string; repo: string; live?: string; embedNote?: string; shots: Shot[]
}

export const projects: Project[] = [
  {
    slug: 'smart-complaint-management', name: 'Smart Complaint Management System', subtitle: 'AI-assisted triage for college complaints',
    tech: ['Python', 'Flask', 'MySQL', 'Gemini API'],
    summary: 'An AI-assisted complaint management application designed to organize complaints and support efficient handling.',
    overview: 'A Flask web application, branded SmartResolve, where registered users file complaints and staff track and resolve them. Gemini reads each new complaint and suggests where it should go and how urgent it is.',
    problem: 'Complaints in a college span hostel, IT, examinations, transport and more. Sorting each one by hand takes time, and urgent issues can sit in the same queue as minor ones.',
    solution: 'On submission, the complaint text is sent to Gemini, which returns a department, an urgency level and a short acknowledgement. These are stored in MySQL with the complaint and shown to staff in a filterable dashboard.',
    features: ['Registration and login with hashed passwords', 'Separate user and staff roles', 'AI classification into 16 departments', 'Low, Medium or High urgency', 'AI-suggested acknowledgement reply', 'Optional image or PDF attachment (up to 5 MB)', 'Personal “My Complaints” history', 'Staff filters by department, urgency and status', 'Status tracking: Open, In Progress, Resolved', 'Analytics charts by department, urgency and status'],
    steps: [['Submit', 'A signed-in user describes the issue and may attach a file.'], ['Classify', 'Gemini returns department, urgency and a reply as structured JSON.'], ['Store', 'The record is saved to MySQL.'], ['Resolve', 'Staff filter the queue and update the status.']],
    repo: 'https://github.com/preethib268/smart-complaint-management-system',
    live: 'https://smart-complaint-management-system-sage.vercel.app/',
    embedNote: 'Signing in may not work inside this frame, because browsers often block cookies for embedded sites. Open the app in a new tab to log in.',
    shots: [
      { src: '/img/complaint-home.webp', alt: 'SmartResolve welcome page with Login and Register cards', caption: 'Welcome screen of the deployed app', w: 800, h: 538 },
      { src: '/img/complaint-login.webp', alt: 'SmartResolve sign-in form', caption: 'Sign-in screen of the deployed app', w: 800, h: 538 },
    ],
  },
  {
    slug: 'studymate', name: 'StudyMate', subtitle: 'Explainable Answerability Detection',
    tech: ['Python', 'Gradio', 'NLP', 'scikit-learn'],
    summary: 'A learning-support application that analyzes questions and study notes to assess whether the notes contain enough information to answer a question.',
    overview: 'Paste or upload your notes, ask a question, and StudyMate reports whether the material appears to cover it, showing the sentence it relied on.',
    problem: 'While revising, it is hard to tell whether your own notes actually answer a likely question, or only mention the topic.',
    solution: 'The deployed version compares the question with each sentence of the notes using TF-IDF vectors and cosine similarity. It then either points to the supporting sentence or explains the gap and suggests terms to study.',
    features: ['Paste notes or upload .txt, .docx or .pdf', 'Answerability check for a typed question', 'Supporting sentence identification', 'Additional relevant context when available', 'Explanation when the notes fall short', 'Study suggestions for missing terms'],
    steps: [['Add notes', 'Paste text or upload a document.'], ['Ask', 'Type the question you want to check.'], ['Compare', 'Sentences are scored against the question.'], ['Explain', 'See the supporting line, or what to study next.']],
    note: 'The live version uses lightweight word-overlap matching, so a question worded differently from the notes may be reported as not covered. The repository also includes experiments with sentence embeddings.',
    repo: 'https://github.com/preethib268/StudyMate',
    live: 'https://study-mate-steel.vercel.app/',
    shots: [{ src: '/img/studymate-home.webp', alt: 'StudyMate interface with notes, question and check button', caption: 'The deployed StudyMate interface', w: 800, h: 538 }],
  },
  {
    slug: 'ai-resume-builder', name: 'AI Resume Builder', subtitle: 'Resume, cover letter and portfolio summary from one form',
    tech: ['Python', 'Streamlit'],
    summary: 'A resume-building application designed to generate structured resumes with organized sections and formatting.',
    overview: 'A Streamlit app in which a student fills one sidebar form and gets three formatted drafts: a resume, a cover letter and a portfolio summary.',
    problem: 'Students often rewrite the same details for every document and struggle to keep the structure consistent.',
    solution: 'The details are entered once. Rule-based templates then place them into clearly sectioned documents.',
    features: ['Single form for name, email, education, skills, projects, achievements and career goal', 'Sectioned resume output', 'Cover letter draft', 'Portfolio summary'],
    steps: [['Fill', 'Enter your details in the sidebar.'], ['Generate', 'Templates assemble the three documents.'], ['Review', 'Read the formatted drafts on the page.']],
    note: 'The public repository generates text with fixed templates. There is no hosted demo yet.',
    repo: 'https://github.com/preethib268/ai-resume-builder',
    shots: [{ src: '/img/resume-output.webp', alt: 'AI Resume Builder showing a generated sample resume', caption: 'The repository code run locally with sample input', w: 1280, h: 860 }],
  },
  {
    slug: 'cloud-analytics', name: 'Cloud-Based Analytics Solution', subtitle: 'From CSV in Amazon S3 to QuickSight dashboards',
    tech: ['AWS S3', 'Amazon QuickSight', 'ETL'],
    summary: 'A cloud-based data analytics solution involving data storage, data preparation and interactive dashboard reporting.',
    overview: 'Internship work at Shellkode: datasets stored in Amazon S3, connected to Amazon QuickSight through manifest files and explored in dashboards. The main mini project used a dataset of about 50,000 best-selling Amazon products.',
    problem: 'A raw CSV with tens of thousands of rows does not show which brands or categories stand out.',
    solution: 'Store the files in S3, describe their location and format in a JSON manifest, load them into QuickSight and build charts for brand, category, price and availability.',
    features: ['Structured CSV storage in Amazon S3', 'JSON manifest files linking S3 to QuickSight', 'Bar, donut, pie and word-cloud visuals', 'A second dashboard exploring a Netflix titles dataset', 'Related labs with Amazon Athena, AWS Glue and AWS Data Pipeline'],
    steps: [['Store', 'Upload the CSV and manifest to an S3 bucket.'], ['Prepare', 'Apply ETL steps and fix loading errors.'], ['Visualize', 'Build QuickSight analyses.'], ['Report', 'Export and document the findings.']],
    note: 'The dashboards live in a private AWS account, so there is no public live view. The images below come from the internship report.',
    repo: 'https://github.com/preethib268/aws-s3-quicksight-dashboard',
    shots: [
      { src: '/img/cloud-dashboard.webp', alt: 'QuickSight dashboard of Netflix titles by release year, type and country', caption: 'Netflix titles dashboard', w: 1020, h: 686 },
      { src: '/img/cloud-brands.webp', alt: 'QuickSight analysis of product brands', caption: 'Brand analysis of the Amazon dataset', w: 1919, h: 826 },
      { src: '/img/cloud-categories.webp', alt: 'QuickSight donut chart of categories by title', caption: 'Category count view, about 49.76K records', w: 1915, h: 948 },
      { src: '/img/cloud-s3.webp', alt: 'S3 bucket holding the dataset CSV and manifest file', caption: 'Dataset and manifest in Amazon S3', w: 1919, h: 400 },
    ],
  },
]
