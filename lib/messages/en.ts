const experiences = [
  {
    role: "Frontend Developer",
    company: "Palm Code, Bali, Indonesia",
    period: "May 2023 – Present",
    highlights: [
      "Build and maintain web apps with React.js, Next.js, TypeScript and Tailwind CSS.",
      "Integrate LLM APIs, design prompts and parse structured responses to automate user workflows.",
      "Develop ERP finance screens for invoicing, expense tracking, financial reporting and transaction management.",
      "Review designs for accessibility and feasibility, then work with backend engineers to connect the screens to RESTful APIs."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Airestate, United States (Remote)",
    period: "March 2024 – June 2024",
    highlights: [
      "Built property search and browsing in Next.js and TypeScript, using Zustand to manage search state.",
      "Integrated a Webflow component library into the React frontend and styled it with Tailwind CSS.",
      "Connected listings from Airtable to an interactive Google map."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Kangean Energy Indonesia Ltd., Jakarta (Remote)",
    period: "August 2023 – March 2024",
    highlights: [
      "Set up the ERP frontend with React.js, Next.js, TypeScript and Tailwind CSS.",
      "Reviewed how staff would use each screen before turning the designs into responsive interfaces.",
      "Checked API specifications with backend developers and connected the ERP data."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Accelego Kreasi Digital, Jakarta (Remote)",
    period: "February 2023 – April 2023",
    highlights: [
      "Built reusable components with React.js, Next.js, Tailwind CSS and Ant Design.",
      "Reviewed UI designs and built responsive inventory screens.",
      "Checked API contracts against the documentation with backend engineers and integrated the endpoints."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "PT. Integrasi Inti Sinergi, Jakarta (Remote)",
    period: "April 2022 – April 2023",
    highlights: [
      "Built and maintained web applications with React.js, Next.js and Sass.",
      "Organized components and styles so the team could update features after launch.",
      "Worked with backend engineers to check API specifications and connect user flows."
    ]
  }
];

const background = [
  {
    id: "teaching",
    label: "Mentorship",
    title: "Teaching",
    role: "React.js Instructor (Part-Time)",
    company: "Superprof, Makassar (Remote)",
    period: "2022 – 2024",
    text: "I helped students set up React projects, design reusable components and debug their assignments. I wrote practice exercises for each student’s skill level."
  },
  {
    id: "internship",
    label: "Early work",
    title: "Internship",
    role: "Software Engineer Intern",
    company: "Dinas Pendidikan Sulawesi Selatan, Makassar",
    period: "December 2019 – January 2020",
    text: "I built a mobile attendance app with Kotlin and Firebase, checked the prototype against the department’s needs and fixed issues before rollout."
  },
  {
    id: "education",
    label: "Degree",
    title: "Education",
    role: "Bachelor of Informatics Engineering (Teknik Informatika)",
    company: "Hasanuddin University, Makassar",
    period: "August 2016 – June 2023"
  }
];

export const en = {
  experiences,
  background,
  skip: "Skip to content",
  portrait: "Portrait of Rizky Alfiansyah",
  career: "Career",
  current: "Current",
  portfolio: "Portfolio",
  empty: "No projects are published yet.",
  samples: "Contact me for work samples",
  code: "Code",
  activity: "GitHub Activity",
  inquiries: "Inquiries",
  website: "Rencraft website",
  about: "About",
  description: "Rizky Alfiansyah is a Forward Deployed Engineer in Bali who builds and deploys AI products with React, Next.js and LLM APIs.",
  og: "Rizky Alfiansyah’s portfolio",
  missing: "Project unavailable",
  missingPage: "Page not found",
  explain: "I couldn’t find this page. Browse my published projects instead.",
  overview: "Overview",
  challenge: "The challenge",
  solution: "The solution & architecture",
  highlights: "Key highlights",
  stack: "Tech stack",
  impact: "Impact",
  skipProject: "Skip to project",
  breadcrumb: "Breadcrumb",
  role: "Role",
  client: "Client",
  demo: "Live demo",
  source: "Source code",
  more: "More projects",
  prev: "Previous project",
  next: "Next project",
  hero: "I’m Rizky, based in Bali. I’ve spent 4+ years building web products with React, Next.js and TypeScript. I also build and deploy AI products like DartClip, which uses an LLM to find highlights in long videos.",
  intro: [
    "I build fast web apps and put ",
    "language models",
    " to work inside them."
  ],
  paragraphs: [
    "I design and ship client frontends with React, Next.js, TypeScript and Tailwind CSS. To automate routine tasks, I write prompts, call LLM APIs and parse structured responses. My ERP screens use REST APIs so finance teams can invoice clients, track expenses, run reports and manage transactions.",
    "I’ve also worked on education and procurement platforms. In my own app, DartClip, I send a video transcript to an LLM and turn the timestamps it returns into suggested clips. Editors can skip straight to the highlights. I built WFC Spot so remote workers can filter a map of Bali for cafés with Wi-Fi and power outlets."
  ]
};
