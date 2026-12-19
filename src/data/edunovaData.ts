export type CategoryName =
  | 'Web Development'
  | 'Digital Marketing'
  | 'Artificial Intelligence'
  | 'Graphic Design';

export interface CourseModule {
  title: string;
  duration: string;
  lessons: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: CategoryName;
  instructor: string;
  instructorRole: string;
  durationHours: number;
  rating: number;
  students: number;
  price: number;
  originalPrice: number;
  level: 'Beginner' | 'Intermediate' | 'Beginner to Advanced';
  featured: boolean;
  image: string;
  shortDescription: string;
  overview: string;
  outcomes: string[];
  projects: string[];
  syllabus: CourseModule[];
}

export interface CategoryInfo {
  name: CategoryName;
  courseCount: number;
  summary: string;
  skills: string;
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_learning_studio_1797485881262.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_edunova_campus_1797485882069.jpg';

export const PLATFORM_STATS = [
  {
    target: 100,
    decimals: 0,
    suffix: '+',
    value: '100+',
    label: 'Courses',
    detail: 'Structured, project-led tracks',
  },
  {
    target: 50,
    decimals: 0,
    suffix: 'K+',
    value: '50K+',
    label: 'Learners',
    detail: 'Across India and beyond',
  },
  {
    target: 25,
    decimals: 0,
    suffix: '+',
    value: '25+',
    label: 'Mentors',
    detail: 'Practicing industry leads',
  },
  {
    target: 4.8,
    decimals: 1,
    suffix: '/5',
    value: '4.8/5',
    label: 'Avg. Rating',
    detail: 'Verified student feedback',
  },
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionSub: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/src/assets/images/hero_learning_studio_1797485881262.jpg',
    alt: 'Learners collaborating on practical software and design projects at EduNova',
    captionTitle: 'Collaborative Cohort Learning',
    captionSub: 'Build real products alongside mentors and peers.',
  },
  {
    id: 'slide-2',
    image: '/src/assets/images/course_fullstack_web_1797485879614.jpg',
    alt: 'Full Stack Web Development workstation with modern UI and code architecture',
    captionTitle: 'Full Stack Engineering',
    captionSub: 'Ship responsive React, Node.js, and database apps.',
  },
  {
    id: 'slide-3',
    image: '/src/assets/images/course_ai_machine_learning_1797485880996.jpg',
    alt: 'AIClub India neural network and applied machine learning visual',
    captionTitle: 'AIClub India · Applied AI',
    captionSub: 'Move from curious learner to confident AI creator.',
  },
  {
    id: 'slide-4',
    image: '/src/assets/images/about_edunova_campus_1797485882069.jpg',
    alt: 'Senior mentor guiding students during an interactive architecture clinic',
    captionTitle: '1-on-1 Mentor Guidance',
    captionSub: 'Direct code reviews, portfolio audits, and career prep.',
  },
];

export interface HiringPartner {
  name: string;
  slug: string;
  logoPath: string;
  brandColorClass: string;
}

export const HIRING_PARTNERS: HiringPartner[] = [
  { name: 'Infosys', slug: 'infosys', logoPath: '/logos/infosys.svg', brandColorClass: 'text-[#007CC3]' },
  { name: 'TCS', slug: 'tcs', logoPath: '/logos/tcs.svg', brandColorClass: 'text-[#0F52BA]' },
  { name: 'Wipro', slug: 'wipro', logoPath: '/logos/wipro.svg', brandColorClass: 'text-[#341F73]' },
  { name: 'Razorpay', slug: 'razorpay', logoPath: '/logos/razorpay.svg', brandColorClass: 'text-[#072654]' },
  { name: 'Paytm', slug: 'paytm', logoPath: '/logos/paytm.svg', brandColorClass: 'text-[#002E6E]' },
  { name: 'Flipkart', slug: 'flipkart', logoPath: '/logos/flipkart.svg', brandColorClass: 'text-[#2874F0]' },
  { name: 'Zoho', slug: 'zoho', logoPath: '/logos/zoho.svg', brandColorClass: 'text-[#E42527]' },
  { name: 'Freshworks', slug: 'freshworks', logoPath: '/logos/freshworks.svg', brandColorClass: 'text-[#25C16F]' },
];

export const LEARNING_ROADMAP = [
  {
    step: '01',
    title: 'Foundations & Setup',
    duration: 'Weeks 1–2',
    description:
      'Start from zero with clear conceptual walkthroughs, developer or design toolkits, and guided starter templates.',
  },
  {
    step: '02',
    title: 'Guided Practical Labs',
    duration: 'Weeks 3–5',
    description:
      'Apply every concept immediately in structured exercises, live campaign briefs, and mentor-led clinic sessions.',
  },
  {
    step: '03',
    title: 'Real-World Capstones',
    duration: 'Weeks 6–8',
    description:
      'Build and deploy production-grade portfolio projects reviewed directly by practicing engineers and designers.',
  },
  {
    step: '04',
    title: 'Career Prep & Certification',
    duration: 'Week 9+',
    description:
      'Complete mock interviews, resume & GitHub audits, and graduate with your verified EduNova Certificate.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'single-course',
    name: 'Single Course Pass',
    subtitle: 'Ideal for mastering one focused discipline at your own pace.',
    price: '₹1,999',
    period: 'Starting per course · Lifetime access',
    features: [
      'Full access to chosen course & updates',
      'Hands-on real-world capstone projects',
      'Downloadable starter kits & notes',
      'Verified Certificate of Completion',
    ],
    ctaLabel: 'Browse Courses',
  },
  {
    id: 'pro-bundle',
    name: 'Pro Career Bundle',
    subtitle: 'Complete multi-skill access with live mentor reviews & career prep.',
    price: '₹5,999',
    period: 'All-access annual pass · Save 60%',
    recommended: true,
    features: [
      'Access to all Web, AI, Marketing & Design tracks',
      'Weekly live mentor Q&A and code/design reviews',
      '1-on-1 resume & portfolio audit session',
      'Mock technical & hiring manager interviews',
    ],
    ctaLabel: 'Join Pro Bundle',
  },
  {
    id: 'campus-team',
    name: 'Campus & Team Cohort',
    subtitle: 'Tailored upskilling workshops for colleges and engineering teams.',
    price: '₹14,999',
    period: 'Per cohort batch (up to 15 seats)',
    features: [
      'Dedicated live instructor & AIClub India labs',
      'Progress tracking & skill assessment rubrics',
      'Custom capstone briefs aligned to industry',
      'Priority placement guidance support',
    ],
    ctaLabel: 'Contact Advisory',
  },
];

export interface LiveWebinar {
  id: string;
  title: string;
  track: string;
  host: string;
  date: string;
  time: string;
  seatsLeft: number;
}

export const UPCOMING_WEBINARS: LiveWebinar[] = [
  {
    id: 'webinar-1',
    title: 'Building Production Full-Stack Apps with React & Node.js',
    track: 'Web Development',
    host: 'Rahul Sharma',
    date: 'Sat, 20 Dec 2026',
    time: '6:00 PM – 7:30 PM IST',
    seatsLeft: 18,
  },
  {
    id: 'webinar-2',
    title: 'AIClub India Live: From Curious Learner to AI Agent Builder',
    track: 'Artificial Intelligence',
    host: 'Aman Gupta',
    date: 'Sun, 21 Dec 2026',
    time: '11:00 AM – 12:30 PM IST',
    seatsLeft: 12,
  },
  {
    id: 'webinar-3',
    title: 'Designing High-Converting Performance Campaigns in 2027',
    track: 'Digital Marketing',
    host: 'Priya Verma',
    date: 'Wed, 24 Dec 2026',
    time: '7:00 PM – 8:15 PM IST',
    seatsLeft: 24,
  },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Web Development',
    courseCount: 12,
    summary: 'Build responsive interfaces, REST APIs, and production web apps from scratch.',
    skills: 'React · Node.js · TypeScript · PostgreSQL',
  },
  {
    name: 'Digital Marketing',
    courseCount: 8,
    summary: 'Plan organic growth, paid acquisition, and measurable campaign analytics.',
    skills: 'SEO · Performance Ads · Social Strategy · Analytics',
  },
  {
    name: 'Artificial Intelligence',
    courseCount: 10,
    summary: 'Move from curious learner to AI creator with practical models and workflows.',
    skills: 'Python · Machine Learning · LLM Apps · Computer Vision',
  },
  {
    name: 'Graphic Design',
    courseCount: 6,
    summary: 'Master visual hierarchy, brand identity, and interactive product interfaces.',
    skills: 'Figma · Design Systems · Typography · Brand Identity',
  },
];

export const COURSES: Course[] = [
  {
    id: 'course-1',
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development',
    category: 'Web Development',
    instructor: 'Rahul Sharma',
    instructorRole: 'Principal Full Stack Architect, 9+ yrs exp.',
    durationHours: 45,
    rating: 4.8,
    students: 2450,
    price: 3999,
    originalPrice: 7999,
    level: 'Beginner to Advanced',
    featured: true,
    image: '/src/assets/images/Full-stack.jpg',
    shortDescription:
      'Go from HTML foundations to deploying production React, Node.js, and database-backed applications.',
    overview:
      'Designed for aspiring developers who want practical engineering depth rather than passive video watching. You will architect, test, and deploy four real-world web applications with mentor code reviews.',
    outcomes: [
      'Build responsive, accessible web interfaces with React and modern CSS',
      'Design RESTful APIs with Node.js, Express, and relational schemas',
      'Implement authentication, role-based access, and payment workflows',
      'Deploy full-stack projects with CI/CD pipelines and clean Git workflows',
    ],
    projects: [
      'Multi-vendor Course Marketplace with Checkout',
      'Real-time Collaborative Task Workspace',
      'Developer Portfolio & Analytics Dashboard',
    ],
    syllabus: [
      {
        title: '01. Semantic HTML, Modern CSS & Responsive Systems',
        duration: '8 Hours',
        lessons: [
          'Document architecture and accessibility landmarks',
          'Flexbox, CSS Grid, and responsive layout systems',
          'Design tokens and utility-first styling',
        ],
      },
      {
        title: '02. JavaScript & TypeScript Foundations',
        duration: '12 Hours',
        lessons: [
          'Asynchronous execution, promises, and fetch pipelines',
          'Type-safe application modeling in TypeScript',
          'DOM manipulation and state patterns',
        ],
      },
      {
        title: '03. Frontend Engineering with React',
        duration: '13 Hours',
        lessons: [
          'Component composition, hooks, and custom state management',
          'Client-side routing, forms, and validation',
          'Performance optimization and testing fundamentals',
        ],
      },
      {
        title: '04. Backend APIs, Databases & Deployment',
        duration: '12 Hours',
        lessons: [
          'Express server design and middleware architecture',
          'Database modeling, queries, and indexing',
          'Authentication, security hardening, and cloud deployment',
        ],
      },
    ],
  },
  {
    id: 'course-2',
    slug: 'complete-digital-marketing',
    title: 'Complete Digital Marketing',
    category: 'Digital Marketing',
    instructor: 'Priya Verma',
    instructorRole: 'Growth Marketing Lead, 8+ yrs exp.',
    durationHours: 30,
    rating: 4.7,
    students: 1820,
    price: 2499,
    originalPrice: 4999,
    level: 'Beginner',
    featured: true,
    image: '/src/assets/images/Digital-marketing.jpg',
    shortDescription:
      'Learn SEO, social media growth, performance advertising, and conversion analytics through live campaign briefs.',
    overview:
      'A structured, hands-on marketing program built around real brand budgets and measurable KPIs. Learn how to turn audience insights into high-converting organic and paid acquisition funnels.',
    outcomes: [
      'Conduct keyword research, technical audits, and on-page SEO optimization',
      'Launch and optimize Meta and Google Ads campaigns with clear ROAS tracking',
      'Build repeatable content calendars and social distribution systems',
      'Analyze user funnels and conversion rates using modern analytics dashboards',
    ],
    projects: [
      '90-Day Organic SEO & Content Growth Plan for a D2C Brand',
      'Live Paid Acquisition Funnel & Budget Allocation Deck',
      'Email Lifecycle Automation & Retention Sequence',
    ],
    syllabus: [
      {
        title: '01. Marketing Strategy & Audience Positioning',
        duration: '6 Hours',
        lessons: [
          'Customer research, ICP mapping, and value propositions',
          'Full-funnel metrics: CAC, LTV, and conversion baselines',
        ],
      },
      {
        title: '02. Search Engine Optimization & Content Systems',
        duration: '8 Hours',
        lessons: [
          'Search intent clustering and editorial calendars',
          'Technical SEO, Core Web Vitals, and schema basics',
        ],
      },
      {
        title: '03. Social Media Growth & Paid Performance',
        duration: '10 Hours',
        lessons: [
          'Instagram, LinkedIn, and YouTube growth playbooks',
          'Google Search & Meta Ads campaign structuring and A/B testing',
        ],
      },
      {
        title: '04. Analytics, Attribution & Reporting',
        duration: '6 Hours',
        lessons: [
          'Tracking conversion events and UTM attribution',
          'Presenting executive performance reports',
        ],
      },
    ],
  },
  {
    id: 'course-3',
    slug: 'ai-and-machine-learning',
    title: 'AI & Machine Learning',
    category: 'Artificial Intelligence',
    instructor: 'Aman Gupta',
    instructorRole: 'Applied AI Researcher & AIClub India Lead',
    durationHours: 40,
    rating: 4.9,
    students: 3100,
    price: 4499,
    originalPrice: 8999,
    level: 'Beginner to Advanced',
    featured: true,
    image: '/src/assets/images/AI & Machine Learning.jpg',
    shortDescription:
      'Go from curious learner to AI creator—master Python data workflows, predictive ML models, and generative AI apps.',
    overview:
      'Part of our flagship AIClub India curriculum track, this course demystifies machine learning math, model evaluation, and modern LLM engineering through practical notebooks and deployable AI tools.',
    outcomes: [
      'Clean, explore, and visualize complex datasets using Python and Pandas',
      'Train, tune, and evaluate supervised and unsupervised ML models',
      'Build retrieval-augmented generation (RAG) and prompt-driven AI tools',
      'Deploy model inference endpoints for real-world web products',
    ],
    projects: [
      'Customer Churn Prediction Engine with Explainability',
      'Document Q&A Assistant Using Semantic Embeddings',
      'Automated Resume & Skill Gap Analyzer',
    ],
    syllabus: [
      {
        title: '01. Python for Data & Numerical Computing',
        duration: '9 Hours',
        lessons: [
          'NumPy vectorization and Pandas data pipelines',
          'Exploratory data analysis and statistical intuition',
        ],
      },
      {
        title: '02. Core Machine Learning Algorithms',
        duration: '12 Hours',
        lessons: [
          'Regression, classification, and tree-based ensembles',
          'Cross-validation, bias-variance tradeoff, and feature engineering',
        ],
      },
      {
        title: '03. Neural Networks & Deep Learning Basics',
        duration: '10 Hours',
        lessons: [
          'Backpropagation, embeddings, and transfer learning',
          'Computer vision and NLP classification workflows',
        ],
      },
      {
        title: '04. Applied Generative AI & Deployment',
        duration: '9 Hours',
        lessons: [
          'Working with foundation models, structured outputs, and RAG',
          'Packaging AI workflows into production APIs',
        ],
      },
    ],
  },
  {
    id: 'course-4',
    slug: 'ui-ux-design-masterclass',
    title: 'UI/UX Design Masterclass',
    category: 'Graphic Design',
    instructor: 'Neha Kapoor',
    instructorRole: 'Lead Product Designer, 7+ yrs exp.',
    durationHours: 25,
    rating: 4.6,
    students: 1200,
    price: 1999,
    originalPrice: 3999,
    level: 'Beginner',
    featured: true,
    image: '/src/assets/images/UI-Ux.jpg',
    shortDescription:
      'Design intuitive digital products with Figma—covering user research, wireframing, typography, and design systems.',
    overview:
      'Learn how professional product designers solve real user problems. From early user interviews and low-fidelity flows to scalable Figma component libraries and developer handoff.',
    outcomes: [
      'Conduct structured usability interviews and synthesize user journeys',
      'Apply typographic scale, spacing grids, and accessible color contrast',
      'Build reusable Figma auto-layout components and design tokens',
      'Present two case studies ready for product design interviews',
    ],
    projects: [
      'End-to-End Fintech Mobile App Redesign',
      'SaaS Analytics Component Library & Token System',
      'Interactive Usability Prototype & Case Study Deck',
    ],
    syllabus: [
      {
        title: '01. UX Research & Information Architecture',
        duration: '6 Hours',
        lessons: [
          'Problem framing, user flows, and task mapping',
          'Rapid sketching and low-fidelity wireframes',
        ],
      },
      {
        title: '02. Visual Craft, Grids & Typography',
        duration: '7 Hours',
        lessons: [
          '8pt spacing systems and responsive breakpoints',
          'Font pairing, hierarchy, and WCAG AA contrast discipline',
        ],
      },
      {
        title: '03. Figma Systems & Interactive Prototyping',
        duration: '7 Hours',
        lessons: [
          'Variables, variants, and auto-layout architecture',
          'Micro-interactions and usability testing flows',
        ],
      },
      {
        title: '04. Portfolio Case Studies & Handoff',
        duration: '5 Hours',
        lessons: [
          'Developer handoff specs and design QA',
          'Structuring high-impact design case studies',
        ],
      },
    ],
  },
  {
    id: 'course-5',
    slug: 'react-typescript-production-systems',
    title: 'React & TypeScript Architecture',
    category: 'Web Development',
    instructor: 'Rahul Sharma',
    instructorRole: 'Principal Full Stack Architect',
    durationHours: 22,
    rating: 4.8,
    students: 980,
    price: 2299,
    originalPrice: 4499,
    level: 'Intermediate',
    featured: false,
    image: '/src/assets/images/course_fullstack_web_1797485879614.jpg',
    shortDescription:
      'Master strict TypeScript patterns, state synchronization, and scalable component architecture for large apps.',
    overview:
      'Go beyond basic React tutorials and learn how senior frontend engineers structure maintainable codebases, custom hooks, and fast data layers.',
    outcomes: [
      'Write expressive generic types and discriminated unions in TypeScript',
      'Eliminate unnecessary re-renders and optimize bundle performance',
      'Build accessible UI primitives with keyboard navigation',
    ],
    projects: ['Enterprise Data Grid & Filter Workbench', 'Accessible Design System Package'],
    syllabus: [
      {
        title: '01. Advanced TypeScript for UI Engineers',
        duration: '7 Hours',
        lessons: ['Generics, utility types, and strict API contracts'],
      },
      {
        title: '02. Scalable React Patterns & Performance',
        duration: '15 Hours',
        lessons: ['Compound components, render profiling, and testing'],
      },
    ],
  },
  {
    id: 'course-6',
    slug: 'performance-ads-and-social-growth',
    title: 'Social Media & Performance Ads Lab',
    category: 'Digital Marketing',
    instructor: 'Priya Verma',
    instructorRole: 'Growth Marketing Lead',
    durationHours: 18,
    rating: 4.7,
    students: 860,
    price: 1799,
    originalPrice: 3499,
    level: 'Beginner',
    featured: false,
    image: '/src/assets/images/Social-Media Marketing.jpg',
    shortDescription:
      'Build data-backed ad creatives, audience tests, and organic social engines that convert.',
    overview:
      'A focused sprint on short-form content hooks, paid social testing frameworks, and landing page conversion alignment.',
    outcomes: [
      'Structure profitable Meta & YouTube ad testing matrices',
      'Write high-converting landing page copy and ad hooks',
      'Measure attribution and optimize cost per acquisition',
    ],
    projects: ['Multi-Channel Campaign Launch Playbook'],
    syllabus: [
      {
        title: '01. Creative Strategy & Hook Frameworks',
        duration: '8 Hours',
        lessons: ['Audience pain points, visual hooks, and landing alignment'],
      },
      {
        title: '02. Media Buying & Scaling Budgets',
        duration: '10 Hours',
        lessons: ['Retargeting funnels, bidding rules, and weekly reporting'],
      },
    ],
  },
  {
    id: 'course-7',
    slug: 'generative-ai-and-prompt-engineering',
    title: 'Generative AI & Agent Workflows',
    category: 'Artificial Intelligence',
    instructor: 'Aman Gupta',
    instructorRole: 'Applied AI Researcher & AIClub India Lead',
    durationHours: 28,
    rating: 4.9,
    students: 1540,
    price: 3499,
    originalPrice: 6999,
    level: 'Intermediate',
    featured: false,
    image: '/src/assets/images/AI.jpg',
    shortDescription:
      'Build reliable LLM workflows, tool-calling assistants, and automated Python pipelines.',
    overview:
      'Learn practical patterns for turning foundation models into dependable software tools—covering structured JSON outputs, evaluation rubrics, and retrieval pipelines.',
    outcomes: [
      'Design deterministic structured-output prompts and tool-calling agents',
      'Evaluate model accuracy and latency with reproducible test suites',
      'Integrate vector search and domain knowledge bases safely',
    ],
    projects: ['Automated Research & Briefing Assistant', 'Customer Support Triage Agent'],
    syllabus: [
      {
        title: '01. LLM Foundations & Structured Outputs',
        duration: '12 Hours',
        lessons: ['Context engineering, function calling, and schema validation'],
      },
      {
        title: '02. Retrieval Pipelines & Evaluation',
        duration: '16 Hours',
        lessons: ['Chunking strategies, hybrid search, and automated evals'],
      },
    ],
  },
  {
    id: 'course-8',
    slug: 'brand-identity-and-visual-design',
    title: 'Brand Identity & Visual Systems',
    category: 'Graphic Design',
    instructor: 'Neha Kapoor',
    instructorRole: 'Lead Product Designer',
    durationHours: 20,
    rating: 4.7,
    students: 740,
    price: 1899,
    originalPrice: 3799,
    level: 'Beginner',
    featured: false,
    image: '/src/assets/images/Graphic-Design.jpg',
    shortDescription:
      'Create memorable logos, typographic guidelines, and marketing collateral with studio-grade precision.',
    overview:
      'Master vector illustration, color harmony, editorial grid layout, and brand guideline documentation for startups and digital products.',
    outcomes: [
      'Develop cohesive visual identities from creative brief to brand book',
      'Craft crisp vector marks, packaging mockups, and social kits',
      'Present design rationale clearly to stakeholders and clients',
    ],
    projects: ['Complete Startup Identity & Brand Guidelines Book'],
    syllabus: [
      {
        title: '01. Concepting, Logo Grids & Typography',
        duration: '10 Hours',
        lessons: ['Visual metaphors, vector craft, and font systems'],
      },
      {
        title: '02. Brand Applications & Packaging',
        duration: '10 Hours',
        lessons: ['Editorial layouts, digital touchpoints, and brand guidelines'],
      },
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Industry Expert Mentors',
    description:
      'Learn directly from practicing engineers, AI researchers, marketers, and designers who ship real products.',
  },
  {
    number: '02',
    title: 'Practical Learning Experience',
    description:
      'Short, focused concept breakdowns paired immediately with hands-on exercises instead of endless theory.',
  },
  {
    number: '03',
    title: 'Real-World Projects',
    description:
      'Graduate with portfolio-ready case studies and deployed projects reviewed against industry standards.',
  },
  {
    number: '04',
    title: 'Lifetime Course Access',
    description:
      'Revisit lessons, updated frameworks, and downloadable starter kits anytime on desktop or mobile.',
  },
  {
    number: '05',
    title: 'Career Guidance',
    description:
      'Get structured resume reviews, mock technical interviews, and actionable portfolio feedback.',
  },
  {
    number: '06',
    title: 'Certificate of Completion',
    description:
      'Earn a verifiable EduNova completion certificate upon finishing coursework and capstone evaluations.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Aarav Mehta',
    role: 'Web Development Student',
    rating: 5,
    quote:
      'The course helped me understand web development from scratch. The practical projects were really useful.',
    outcome: 'Built 3 full-stack apps and landed a Junior Frontend role in 4 months.',
  },
  {
    name: 'Simran Kaur',
    role: 'Digital Marketing Student',
    rating: 5,
    quote:
      'Amazing mentors and easy-to-understand lessons. I gained confidence in digital marketing.',
    outcome: 'Launched live campaigns and joined a Delhi NCR growth agency.',
  },
  {
    name: 'Rohan Deshmukh',
    role: 'AI & Machine Learning Student',
    rating: 5,
    quote:
      'AIClub India tracks inside EduNova bridged the gap between Python basics and building real AI tools.',
    outcome: 'Deployed an automated document assistant as his capstone project.',
  },
  {
    name: 'Ananya Iyer',
    role: 'UI/UX Design Student',
    rating: 5,
    quote:
      'Neha Kapoor’s design critiques transformed how I structure wireframes and accessible component systems.',
    outcome: 'Completed 2 Figma case studies and received a Product Design internship.',
  },
  {
    name: 'Kabir Malhotra',
    role: 'Full Stack Web Student',
    rating: 5,
    quote:
      'The code reviews and mock interviews gave me clarity on what product engineering teams actually test.',
    outcome: 'Transitioned from college graduate to Full Stack Engineer in Noida.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Are the courses beginner-friendly?',
    answer:
      'Yes. Every flagship track starts with core foundations before progressing to intermediate and advanced project builds, so students and career switchers can follow comfortably.',
  },
  {
    question: 'Will I receive a certificate?',
    answer:
      'Yes. Once you complete the modules and submit the capstone project, you receive a verified EduNova Certificate of Completion that you can share on LinkedIn and your resume.',
  },
  {
    question: 'Can I access courses on mobile?',
    answer:
      'Yes. EduNova is fully responsive across mobile, tablet, and desktop browsers, allowing you to watch lessons and review notes wherever you are.',
  },
  {
    question: 'Do you provide placement assistance?',
    answer:
      'Yes. All enrolled learners get access to career guidance sessions, portfolio and GitHub audits, resume workshops, and mock interview preparation.',
  },
  {
    question: 'How long will I have access to the courses?',
    answer:
      'You receive lifetime access to all enrolled courses, including future curriculum refreshes, project templates, and downloadable resources.',
  },
];

export const MENTOR_HIGHLIGHTS = [
  {
    name: 'Rahul Sharma',
    role: 'Full Stack Web Development',
    bio: '9+ years architecting scalable React & Node.js applications for high-growth SaaS teams.',
  },
  {
    name: 'Priya Verma',
    role: 'Complete Digital Marketing',
    bio: 'Led performance acquisition and organic growth campaigns across 40+ consumer brands.',
  },
  {
    name: 'Aman Gupta',
    role: 'AI & Machine Learning · AIClub India',
    bio: 'Applied AI engineer guiding curious learners from Python fundamentals to production AI.',
  },
  {
    name: 'Neha Kapoor',
    role: 'UI/UX Design Masterclass',
    bio: 'Product design lead specializing in accessible design systems and consumer mobile apps.',
  },
];

export const CONTACT_INFO = {
  email: 'support@edunova.in',
  phone: '+91 98765 43210',
  address: 'Sector 62, Noida, Uttar Pradesh',
  hours: 'Monday – Saturday, 9:30 AM – 7:00 PM IST',
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
