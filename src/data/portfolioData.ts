export type ProjectCategory = 'all' | 'python' | 'web' | 'ai' | 'academic' | 'tools';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year?: string;
  semester: string;
  role: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface CertificateItem {
  id: string;
  course: string;
  duration: string;
  category: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  verificationUrl?: string;
}

export const STUDENT_PROFILE = {
  name: 'Sumit Upadhyay',
  college: 'R&D Polytechnic College',
  program: 'Diploma in CSE',
  fullProgram: 'Diploma in Computer Science & Engineering',
  semester: '6th Semester',
  yearLabel: 'Final Year Student',
  email: 'sumitup383@gmail.com',
  location: 'India',
  availability: 'Open to internships, entry-level roles & collaborative builds',
};

export const HERO_MEDIA = {
  background: '/src/assets/images/hero_skybloom_meadow_1798132027064.jpg',
  aboutDesk: '/src/assets/images/about_studio_desk_1798132029055.jpg',
};

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Projects', href: '#projects'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Skills', href: '#skills'},
  {label: 'Contact', href: '#contact'},
];

export const CORE_WORDMARKS = ['React', 'JavaScript', 'Python', 'Java', 'SQL'];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lost-and-found',
    number: '01',
    title: 'Lost and Found Management System',
    subtitle: 'Full-stack Flask platform for reporting and recovering items',
    category: 'python',
    categoryLabel: 'Python & Flask',
    semester: 'Web Application',
    role: 'Backend & Full-Stack Development',
    image: '/src/assets/images/project_lost_and_found_1798132957811.jpg',
    imageAlt: 'Minimalist tray holding everyday lost-and-found items next to a silver laptop in soft daylight',
    summary:
      'A web-based platform built with Python, Flask, SQLAlchemy, and SQLite where users report lost and found items, submit return requests, and track updates through an admin dashboard.',
    overview:
      'Designed to streamline how lost belongings are logged, searched, and returned, this full-stack application combines structured relational data modeling with SQLAlchemy and SQLite alongside Flask-powered authentication, category filtering, return request workflows, user notifications, and centralized administrative moderation.',
    highlights: [
      'Secure user authentication with separate user and administrator workflows',
      'Structured item reporting for both lost and found belongings with categories',
      'Keyword search and category filtering to locate matching items quickly',
      'Return request tracking, status notifications, and an admin management dashboard',
    ],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Authentication', 'Admin Dashboard'],
    featured: true,
  },
  {
    id: 'booknest-bookstore',
    number: '02',
    title: 'BookNest – Online Bookstore',
    subtitle: 'Modern editorial bookstore discovery experience',
    category: 'web',
    categoryLabel: 'Web Design',
    semester: 'Frontend Web Project',
    role: 'UI Design & Web Development',
    image: '/src/assets/images/project_booknest_bookstore_1798132957806.jpg',
    imageAlt: 'Sunlit bookstore display table with neatly stacked hardcover books and a slim laptop',
    summary:
      'A modern, user-friendly online bookstore website organized across Fiction, Science, Technology, History, and Self-Development with featured books, bestsellers, and customer reviews.',
    overview:
      'BookNest focuses on calm browsing and clear discovery for readers. Its layout pairs a structured navigation bar and search bar with curated category shelves—Fiction, Science, Technology, History, and Self-Development—alongside dedicated featured books, bestseller highlights, and reader review sections.',
    highlights: [
      'Clean navigation bar paired with an accessible book search bar',
      'Dedicated categories: Fiction, Science, Technology, History, and Self-Development',
      'Curated Featured Books and Bestsellers sections for quick discovery',
      'Customer reviews integrated into a responsive, reader-friendly interface',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Web Design'],
    featured: true,
  },
  {
    id: 'cyberguard-ai',
    number: '03',
    title: 'CyberGuard AI – AI Chatbot',
    subtitle: 'Conversational cybersecurity assistant built on Botpress',
    category: 'ai',
    categoryLabel: 'AI & Cybersecurity',
    semester: 'AI Chatbot Project',
    role: 'Chatbot Design & Cybersecurity Knowledge Flow',
    image: '/src/assets/images/project_cyberguard_ai_1798132958474.jpg',
    imageAlt: 'Sculpted translucent frosted-glass shield beside pale sky-blue glass speech-wave forms',
    summary:
      'An AI-powered chatbot built with Botpress that shares clear cybersecurity information and answers foundational questions on online safety, threats, and best practices.',
    overview:
      'CyberGuard AI makes introductory cybersecurity awareness approachable through guided conversation. Built using Botpress, the assistant responds to common questions about digital safety concepts, everyday security habits, and foundational threat terminology in a clear, structured tone.',
    highlights: [
      'Built on Botpress with guided conversation flows for foundational topics',
      'Answers common cybersecurity questions in plain, beginner-friendly language',
      'Designed around practical awareness of safe browsing, passwords, and threats',
      'Structured as a lightweight web-ready assistant for quick information lookup',
    ],
    stack: ['Botpress', 'AI Chatbot', 'Cybersecurity', 'Conversational Flow'],
    featured: true,
  },
  {
    id: 'campus-portal',
    number: '04',
    title: 'Campus Notes & Attendance Portal',
    subtitle: 'Academic workflow hub for polytechnic students',
    category: 'academic',
    categoryLabel: 'Academic Build',
    year: '2026',
    semester: '6th Semester Capstone',
    role: 'Design & Full-Stack Development',
    image: '/src/assets/images/project_campus_portal_1798132028505.jpg',
    imageAlt: 'Laptop showing a clean academic portal dashboard interface on a minimalist desk',
    summary:
      'A unified student workspace for organizing semester-wise lecture notes, tracking subject attendance percentages, and checking upcoming lab schedules.',
    overview:
      'Built as a final-year capstone concept for R&D Polytechnic College, this web portal simplifies everyday student tracking. It replaces scattered PDFs and spreadsheets with a clear semester dashboard, subject-wise attendance alerts, and instant search across study materials.',
    highlights: [
      'Subject-wise attendance calculator with 75% eligibility indicator',
      'Organized repository for 1st to 6th semester CSE notes and lab manuals',
      'Fast keyboard-friendly search across subjects, units, and exam notices',
      'Responsive layout tailored for both desktop labs and student phones',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'SQL', 'REST APIs'],
  },
  {
    id: 'algo-visualizer',
    number: '05',
    title: 'Algorithm Visualizer Studio',
    subtitle: 'Interactive sorting and pathfinding sandbox',
    category: 'tools',
    categoryLabel: 'Learning Tool',
    year: '2025',
    semester: '5th Semester Project',
    role: 'Core Logic & UI Engineering',
    image: '/src/assets/images/project_algo_visualizer_1798132030090.jpg',
    imageAlt: 'Frosted glass cubes and blue acrylic bars arranged in ascending sorted sequence',
    summary:
      'Step-by-step visual explanations of Bubble Sort, Merge Sort, Quick Sort, and Binary Search crafted to make Data Structures exams intuitive.',
    overview:
      'Inspired by classroom DSA discussions, this interactive study tool lets learners pause, step forward, adjust speed, and inspect comparisons in real time. Each algorithm pairs clean visual transitions with its concise time and space complexity notes.',
    highlights: [
      'Adjustable array size and playback speed for clear step tracing',
      'Visual highlights distinguishing active comparisons, swaps, and sorted regions',
      'Side-by-side Best, Average, and Worst-case complexity reference',
      'Accessible reduced-motion mode and keyboard playback shortcuts',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Data Structures'],
  },
  {
    id: 'expense-ledger',
    number: '06',
    title: 'Student Budget Ledger',
    subtitle: 'Minimal monthly expense and savings planner',
    category: 'web',
    categoryLabel: 'Web App',
    year: '2025',
    semester: '4th Semester Build',
    role: 'Frontend Development & UX',
    image: '/src/assets/images/project_expense_tracker_1798132028705.jpg',
    imageAlt: 'Minimalist tablet showing clean financial line charts next to a white graph notebook',
    summary:
      'A calm personal finance tracker designed for hostel and college budgets, categorizing books, travel, meals, and project components.',
    overview:
      'Created to practice state management and clean data presentation, Student Budget Ledger keeps monthly spending easy to review without overwhelming menus. Users log expenses quickly, filter by category, and export concise monthly summaries.',
    highlights: [
      'Quick-add entry flow for daily student expenses and allowances',
      'Category summaries with clear monthly spending comparisons',
      'Local browser storage support for instant zero-setup access',
      'Clean printable summary view for semester-end expense review',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Local Storage'],
  },
  {
    id: 'event-board',
    number: '07',
    title: 'Polytechnic Notice & Event Board',
    subtitle: 'Digital bulletin for workshops and seminars',
    category: 'academic',
    categoryLabel: 'Campus Web',
    year: '2024',
    semester: '3rd Semester Project',
    role: 'UI Design & Frontend Build',
    image: '/src/assets/images/project_event_board_1798132028095.jpg',
    imageAlt: 'Sunlit modern college courtyard arches reflecting blue sky and soft white clouds',
    summary:
      'A clean digital notice board highlighting technical fests, coding competitions, exam circulars, and practical submission deadlines.',
    overview:
      'Designed around crisp editorial typography and high legibility, this board ensures important campus announcements never get lost in long chat threads. Notices are sorted chronologically with clear department labels and deadline reminders.',
    highlights: [
      'Chronological announcement feed with department and category filtering',
      'One-click deadline saving and clean calendar date grouping',
      'High-contrast typography engineered for quick hallway kiosk reading',
      'Zero-clutter mobile layout for checking circulars on the move',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'JSON Data'],
  },
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'python-programming-course',
    course: 'Python Programming',
    duration: '3 Months',
    category: 'Programming / Technical Training',
    description:
      'Completed a 3-month technical training course in Python Programming covering core language fundamentals, logical problem solving, and practical software development exercises.',
  },
];

export const SKILL_GROUPS = [
  {
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages practiced through diploma labs, coursework, and personal builds.',
    items: ['C & C++', 'Python', 'Java', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    index: '02',
    title: 'Web & Interface Craft',
    description: 'Building responsive, accessible layouts with modern frontend tooling.',
    items: ['React', 'HTML5 & Semantic Markup', 'CSS3 & Tailwind CSS', 'Responsive Design', 'UI Prototyping'],
  },
  {
    index: '03',
    title: 'Backend, Databases & Tools',
    description: 'Frameworks, databases, and conversational platforms used across practical projects.',
    items: [
      'Flask, SQLAlchemy & SQLite',
      'MySQL & Relational Modeling',
      'Botpress & AI Chatbots',
      'Git, GitHub & VS Code',
      'REST API Integration',
    ],
  },
  {
    index: '04',
    title: 'Core CSE Subjects',
    description: 'Foundational computer science theory studied across six diploma semesters.',
    items: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Cybersecurity Fundamentals',
      'Software Engineering',
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: '2025 – 2026',
    stage: '6th Semester · Final Year',
    title: 'Capstone Project & Career Readiness',
    institution: 'R&D Polytechnic College',
    detail:
      'Completing the final semester of Diploma in Computer Science & Engineering, focused on the capstone web portal, software testing fundamentals, and preparing for internships and junior developer roles.',
  },
  {
    period: '2024 – 2025',
    stage: '4th & 5th Semester',
    title: 'Core Engineering & Web Development',
    institution: 'R&D Polytechnic College',
    detail:
      'Deepened practical command of Database Management Systems, Java programming, Operating Systems, Computer Networks, and interactive frontend projects built with React and JavaScript.',
  },
  {
    period: '2023 – 2024',
    stage: '1st – 3rd Semester',
    title: 'Computing Foundations & Logic',
    institution: 'R&D Polytechnic College',
    detail:
      'Built strong fundamentals in C programming, digital logic, computer architecture, web basics (HTML/CSS), and structured problem solving through practical laboratory sessions.',
  },
];
