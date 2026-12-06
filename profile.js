// ============================================================
//  PROFILE DATA — edit this file to update the whole website
//  Everything here comes from information Anam supplied or from
//  her live websites. Nothing is invented. Empty lists are simply
//  not displayed (e.g. training, volunteering).
// ============================================================

export const profile = {
  name: 'Anam Majid',
  brand: 'Anam AI Studio / Anam Tech Studio',
  roles: ['AI Developer', 'Web Developer', 'Creative Technologist', 'Digital Creator', 'Automation Enthusiast'],

  // CV: upload your PDF to the repo root (same place as index.html) and set the path below, e.g. '/Anam-Majid-CV.pdf'
  // While this is null the CV buttons show "CV coming soon" (no fake file is ever created).
  cv: { file: '/Anam-Majid-CV.pdf', downloadName: 'Anam-Majid-CV.pdf' },

  about: [
    "I'm Anam Majid, a Data Science student at Virtual University of Pakistan and the founder of Anam AI Studio, also working as Anam Tech Studio. What began as helping classmates with their CVs grew into a studio serving students, job seekers and professionals across Pakistan.",
    "I design and build websites and AI-powered products: ResQAI Pakistan, a multilingual AI emergency assistant that qualified for the National Final of the Alibaba Cloud AI Hackathon Pakistan 2026; the MZG Connect community platform; my own CV studio website; and SanitaryPro, a shop management system.",
    "I care about work that is clear, fast and genuinely useful: AI where it actually helps, clean web development, and creative technology that makes a digital presence feel professional."
  ],

  areas: [
    'Artificial Intelligence', 'Website Development', 'Software Development', 'WordPress',
    'Digital Marketing', 'SEO', 'Video Editing', 'Content Creation',
    'Data Analytics', 'Automation', 'IT Support', 'Digital Operations'
  ],

  // Only numbers that can be verified from the projects themselves.
  stats: [
    { value: 4, label: 'Projects showcased' },
    { value: 6, label: 'Emergency types covered by ResQAI Pakistan' },
    { value: 5, label: 'CV template designs on my studio site' }
  ]
};

// ---------------- Social + contact (verified list) ----------------
export const socials = [
  { key: 'email',     label: 'Email',     handle: 'anamaitech5@gmail.com',  url: 'mailto:anamaitech5@gmail.com' },
  { key: 'whatsapp',  label: 'WhatsApp',  handle: '+92 316 6687805',        url: 'https://wa.me/923166687805' },
  { key: 'linkedin',  label: 'LinkedIn',  handle: 'anam-majid',             url: 'https://www.linkedin.com/in/anam-majid-9b41b4360' },
  { key: 'facebook',  label: 'Facebook',  handle: 'Anam Tech Studio',       url: 'https://web.facebook.com/anamtechstudio' },
  { key: 'instagram', label: 'Instagram', handle: '@anamaistudio',          url: 'https://www.instagram.com/anamaistudio' },
  { key: 'tiktok',    label: 'TikTok',    handle: '@anamaistudio',          url: 'https://www.tiktok.com/@anamaistudio' }
];

// ---------------- Skills (no ratings, no percentages) ----------------
export const skills = [
  { title: 'AI & Generative AI', items: ['AI Tools', 'Generative AI', 'AI-assisted development', 'Automation'] },
  { title: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Website Development'] },
  { title: 'Digital Marketing', items: ['SEO', 'Digital Marketing', 'Social Media Management', 'Content Creation'] },
  { title: 'Creative Technology', items: ['Video Editing', 'AI Video Generation', 'Digital Design', 'Creative Development'] },
  { title: 'Technical Operations', items: ['Data Analytics', 'Microsoft Office', 'IT Support', 'Software Operations'] }
];

// ---------------- Experience / education / etc. ----------------
// Each list is optional. Add { title, org, period, text } objects.
export const experience = [
  {
    title: 'Computer Operator / Office Assistant',
    org: 'Leads School System, Muzaffargarh',
    period: 'July 2025 – July 2026',
    text: ''
  },
  {
    title: 'Assistant Visiting Faculty / Computer Lab Assistant',
    org: 'Vocational Training Institute (VTI), Muzaffargarh',
    period: 'January 2025 – June 2025 (hourly basis)',
    text: ''
  },
  {
    title: 'Virtual Intern – Volunteer Management Department',
    org: 'Alkhidmat Foundation Pakistan',
    period: '2026',
    text: ''
  },
  {
    title: 'Founder & Developer',
    org: 'Anam AI Studio',
    period: '',
    text: 'Runs a CV and resume design studio offering CVs, ATS resumes, cover letters and LinkedIn optimization, and built the studio website including its browser-based CV builder.'
  },
  {
    title: 'Website Developer & Team Member',
    org: 'MZG Connect · Digital Muzaffargarh Initiative',
    period: '',
    text: 'Part of the Digital Muzaffargarh initiative team and the developer of the MZG Connect website, which links local businesses, institutions and young people.'
  },
  {
    title: 'Solo Participant & Developer',
    org: 'Alibaba Cloud AI Hackathon Pakistan 2026',
    period: '2026',
    text: 'Built ResQAI Pakistan, a multilingual AI emergency and disaster assistant, and took it through to the National Final in Islamabad.'
  }
];

export const education = [
  { title: 'BS in Data Science (in progress)', org: 'Virtual University of Pakistan', period: '', text: '' },
  { title: 'Intermediate (Pre-Medical)', org: 'Government Women College', period: '2021–2023', text: '' },
  { title: 'Matric (Science)', org: 'Government Girls High School', period: '2019–2021', text: '' }
];

export const training = [];       // e.g. { title, org, period, text }
export const volunteering = [];   // e.g. { title, org, period, text }

export const certifications = [
  { title: 'Information Technology (Computer Operator – Level 2)', org: 'PVTC / NAVTTC (VTI), Muzaffargarh', period: '' },
  { title: 'Data Analytics Specialist – Certiport (Pearson VUE)', org: 'GCT Muzaffargarh', period: '' },
  { title: 'Digital Literacy Program (DLP)', org: 'Circle Women Association Muzaffargarh', period: '' },
  { title: 'YouTube Automation Course', org: 'Alkhidmat Foundation Muzaffargarh', period: '' },
  { title: 'Digital Marketing', org: 'Banoqabil Alkhidmat Foundation Muzaffargarh', period: '' },
  { title: 'Certificate of Appreciation (100% Attendance)', org: 'Vocational Training Institute (VTI), Muzaffargarh', period: '' },
  {
    title: 'Participation Certificate',
    org: 'Alibaba Cloud AI Hackathon Pakistan 2026 · Lahore Regional Technical Evaluation',
    period: '2026'
  }
];

export const achievements = [
  { title: 'Project qualified at Grade 2A', text: 'ResQAI Pakistan passed the hackathon evaluation stage.' },
  { title: 'Presented at the Lahore regional round', text: 'Presented ResQAI Pakistan at LUMS, Lahore, where the judges praised the idea.' },
  { title: 'Qualified for the National Final', text: 'Selected for the national final in Islamabad.' }
];
