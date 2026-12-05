export interface Project {
  id: string;
  title: string;
  description: string;
  fullDetails?: string;
  category: 'AI / ML' | 'Computer Vision' | 'Full-Stack Web' | 'Mobile App' | 'Data Analytics';
  image: string;
  tags: string[];
  github: string;
  demo?: string;
  playStore?: string;
  badgeLabel?: string;
  featured?: boolean;
}

export interface UIDesign {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  figmaUrl?: string;
  prototypeUrl?: string;
}

export interface SkillCategory {
  title: string;
  shortLabel: string;
  accent: 'primary' | 'secondary' | 'coral';
  skills: { name: string }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
}

export const PERSONAL_INFO = {
  name: "KIRUTHIKEYAN S.",
  title: "Full Stack, App & AI Developer",
  subtitle: "Building Modern Websites, Mobile Apps & Intelligent AI Solutions.",
  tagline: "I build modern web applications, published Android apps, and intelligent digital solutions combining full-stack development with AI.",
  heroDescription:
    "B.Tech graduate in Artificial Intelligence and Data Science from Velammal Engineering College (2022–2026). I am a Full Stack, App & AI Developer building websites, Android apps (published on Google Play), FastAPI backends, and Computer Vision solutions.",
  aboutBio:
    "I'm a Full Stack, App & AI Developer interested in building websites, mobile applications, and AI-powered solutions.\n\nCurrently working in the AI field, while also developing Android apps (published on Google Play Store) and taking on freelance website development projects.\n\nI'm open to freelance opportunities, app & website development projects, and collaborations where I can contribute my technical skills and continue growing as a developer.",
  education: {
    degree: "B.Tech in Artificial Intelligence & Data Science",
    field: "Artificial Intelligence and Data Science",
    college: "Velammal Engineering College",
    period: "2022 – 2026",
    status: "Graduated",
  },
  contact: {
    email: "kiruthikeyangiri@gmail.com",
    phone: "9952181914",
    linkedin: "https://www.linkedin.com/in/s-kiruthikeyan/",
    github: "https://github.com/Kiruthikeyan-S",
    behance: "https://www.behance.net/kirukeyan",
    hackerrank: "https://www.hackerrank.com/profile/kiruthikeyangiri",
    location: "Chennai, Tamil Nadu, India",
  },
};

export const INTERESTS = [
  "Full Stack Development",
  "AI & Machine Learning",
  "Computer Vision & OCR",
  "Document Intelligence",
  "FastAPI & Python",
  "React & TypeScript",
  "React Native & Expo",
  "UI/UX Design & Figma",
  "Data Engineering & Analytics",
  "Power BI Dashboards",
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    shortLabel: "FRONTEND",
    accent: "primary",
    skills: [
      { name: "React 19" },
      { name: "TypeScript" },
      { name: "JavaScript (ES6+)" },
      { name: "React Native & Expo" },
      { name: "Next.js & Vue.js" },
      { name: "Tailwind CSS" },
      { name: "HTML5 & CSS3" },
    ],
  },
  {
    title: "Backend",
    shortLabel: "BACKEND",
    accent: "secondary",
    skills: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "Node.js" },
      { name: "Streamlit" },
      { name: "REST APIs & WebRTC" },
    ],
  },
  {
    title: "AI & ML",
    shortLabel: "AI & ML",
    accent: "coral",
    skills: [
      { name: "Machine Learning" },
      { name: "Computer Vision" },
      { name: "YOLOv11 & PyTorch" },
      { name: "EasyOCR, RapidOCR & Tesseract" },
      { name: "OpenCV" },
      { name: "Scikit-learn, Pandas & NumPy" },
      { name: "Groq LPU & Whisper" },
    ],
  },
  {
    title: "Database",
    shortLabel: "DATABASE",
    accent: "primary",
    skills: [
      { name: "MongoDB Atlas" },
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "MySQL" },
      { name: "SQLite" },
    ],
  },
  {
    title: "Tools",
    shortLabel: "TOOLS",
    accent: "secondary",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "Power BI" },
      { name: "Jupyter & Colab" },
    ],
  },
  {
    title: "Other",
    shortLabel: "OTHER",
    accent: "coral",
    skills: [
      { name: "UI/UX Design (Figma)" },
      { name: "Wireframing & Prototyping" },
      { name: "Design Systems" },
      { name: "API Integration" },
      { name: "Website Testing" },
      { name: "Deployment" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Data Analyst | Software Tester | AI Engineering",
    company: "Accelinnovele",
    duration: "August 31, 2026 – Present",
    description: [
      "Data Analytics: Working with data, analysing information, and supporting data-related tasks.",
      "Software Testing: Testing applications, identifying bugs, and checking functionality.",
      "AI Engineering: Contributing to AI-related tasks and projects while developing practical experience in data analytics, software quality, and AI technologies.",
    ],
    skills: ["Data Analytics", "Software Testing", "AI Engineering", "Bug Tracking", "Quality Assurance"],
  },
  {
    role: "UI Developer Intern",
    company: "Duhzine IT Solutions Pvt. Ltd.",
    duration: "March 2026 – June 2026",
    description: [
      "Designed and developed modern user interfaces for web and mobile applications.",
      "Created low-fidelity wireframes, interactive prototypes, and high-fidelity UI designs using Figma.",
      "Worked closely with developers to ensure accurate implementation and responsive design across devices.",
      "Maintained design consistency using reusable components and design systems.",
    ],
    skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "Design Systems"],
  },
  {
    role: "UI Developer Intern",
    company: "Amdox Technologies",
    duration: "November 2025 – February 2026",
    description: [
      "Designed wireframes, prototypes, and high-fidelity user interfaces for web and mobile applications.",
      "Collaborated directly with developers to ensure responsive implementation and design consistency.",
      "Created reusable UI components and optimized user flows.",
    ],
    skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "UI/UX Design"],
  },
  {
    role: "Robotics & Machine Learning Intern",
    company: "Atlanwa",
    duration: "November 2024 – December 2024",
    description: [
      "Integrated ML models into robotic systems and worked on computer vision pipelines and embedded AI deployments.",
      "Built a real-time OCR system with YOLOv11 that detects and reads characters on the fly.",
      "Performed data preprocessing, model tuning, and hardware interface validation.",
    ],
    skills: ["Python", "Machine Learning", "Computer Vision", "YOLOv11", "Embedded AI"],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "p-1",
    title: "QRINOVA (Android App)",
    description: "Published Android QR & barcode scanner app on Google Play Store with local & cloud storage, fast scanning, and real-time malicious URL protection.",
    fullDetails: "Built with React Native (Expo SDK 52, TypeScript) and published on Google Play Store (com.kiruthikeyan.scanner). Supports history sync, rich QR formats, and safety checks.",
    category: "Mobile App",
    image: "/project-1.jpg",
    tags: ["React Native", "Expo", "TypeScript", "Android", "Google Play"],
    github: "https://github.com/Kiruthikeyan-S/QR-scanner-app",
    playStore: "https://play.google.com/store/apps/details?id=com.kiruthikeyan.scanner",
    badgeLabel: "GOOGLE PLAY APP",
    featured: true,
  },
  {
    id: "p-1b",
    title: "QR & Barcode Optical Suite (Website)",
    description: "Standalone public web application for generating and scanning QR codes & barcodes with 6-pass optical detection, 17 symbologies, and OCR.",
    fullDetails: "Production web platform built with React (Vite + Tailwind CSS) and a Python FastAPI optical engine using OpenCV, ZXing-CPP, and RapidOCR.",
    category: "Full-Stack Web",
    image: "/project-3.jpg",
    tags: ["React", "FastAPI", "Python", "OpenCV", "ZXing-CPP", "RapidOCR"],
    github: "https://github.com/Kiruthikeyan-S/QR-Generater",
    demo: "https://qr-generater-o0pu.onrender.com/",
    badgeLabel: "LIVE WEBSITE",
    featured: true,
  },
  {
    id: "p-2",
    title: "YCLICK",
    description: "AI interior space redesign application featuring room image uploads, redesign concepts (Budget, Balanced, Premium), prioritized improvements, and product recommendations.",
    fullDetails: "Mobile application built with React Native, Expo, TypeScript, and a Python FastAPI backend supporting 5 space categories and interactive 3D room views.",
    category: "AI / ML",
    image: "/project-2.jpg",
    tags: ["React Native", "Expo", "TypeScript", "FastAPI", "Generative AI"],
    github: "https://github.com/Kiruthikeyan-S/Yclick-app",
    badgeLabel: "CONCEPT PREVIEW",
    featured: true,
  },
  {
    id: "p-3",
    title: "DATA CLEAN (DataFlow)",
    description: "Document processing pipeline involving OCR, automated text cleaning, schema normalization, entity matching, and structured data generation.",
    fullDetails: "Implements all 12 fundamental data cleaning operations and audits datasets against 7 industry data quality dimensions without manual schema definitions.",
    category: "Data Analytics",
    image: "/project-2.jpg",
    tags: ["Python", "FastAPI", "Pandas", "Data Engineering", "Schema Normalization"],
    github: "https://github.com/Kiruthikeyan-S/data-clean",
    badgeLabel: "CONCEPT PREVIEW",
    featured: true,
  },
  {
    id: "p-4",
    title: "UTILITY BOT",
    description: "Enterprise document processing and verification tools involving OCR, computer vision, and AI validation for Indian ID documents.",
    fullDetails: "Extracts, authenticates, and validates Aadhaar, PAN, and Driving Licence documents in under 1.2s using FastAPI, React 18, OpenCV, Groq LPU (Llama 3.3 70B), and MongoDB Atlas.",
    category: "AI / ML",
    image: "/project-1.jpg",
    tags: ["FastAPI", "React", "OpenCV", "Llama 3.3 (Groq)", "MongoDB Atlas"],
    github: "https://github.com/Kiruthikeyan-S/Utility-bot-",
    badgeLabel: "CONCEPT PREVIEW",
    featured: true,
  },
  {
    id: "p-5",
    title: "RESIZE STUDIO",
    description: "Online image resizing tool supporting multiple commercial aspect ratios with both mathematical LANCZOS resizing and AI generative outpainting.",
    fullDetails: "Features Mode A (Pillow LANCZOS resize) and Mode B (Cloudflare Workers AI generative background outpainting with RapidOCR text erasing).",
    category: "AI / ML",
    image: "/project-3.jpg",
    tags: ["React 19", "FastAPI", "Cloudflare Workers AI", "RapidOCR", "Pillow"],
    github: "https://github.com/Kiruthikeyan-S/Resize-studio",
    demo: "https://resize-studio.onrender.com/",
    badgeLabel: "LIVE APPLICATION",
    featured: true,
  },
  {
    id: "p-6",
    title: "IRIS-BIO",
    description: "Cross-platform browser-based 1:1 iris biometric identity verification system using genuine iris annular texture patterns and anti-spoofing.",
    fullDetails: "Implements WebRTC eye-tracking reticle, radial integro-differential iris boundary localization, active blink/gaze liveness, and 2D FFT Moiré frequency defense.",
    category: "Computer Vision",
    image: "/project-1.jpg",
    tags: ["Python", "FastAPI", "OpenCV", "WebRTC", "Biometrics"],
    github: "https://github.com/Kiruthikeyan-S/IRIS-BIO",
    badgeLabel: "COMPUTER VISION",
  },
  {
    id: "p-7",
    title: "EasyOCR + YOLOv11",
    description: "AI & Data Science OCR pipeline fine-tuned to detect and reconstruct digital text from LCD screens, digital meters, and printed documents.",
    fullDetails: "Combines a fine-tuned YOLO11x object detection neural network with EasyOCR and spatial bounding-box reconstruction, deployed on Streamlit.",
    category: "Computer Vision",
    image: "/project-1.jpg",
    tags: ["YOLOv11", "EasyOCR", "PyTorch", "OpenCV", "Streamlit"],
    github: "https://github.com/Kiruthikeyan-S/Easyocr-YOLO-project",
    demo: "https://easyocr-yolo-azm8w2htwpwgpo5x3tchyq.streamlit.app/",
    badgeLabel: "LIVE APPLICATION",
  },
  {
    id: "p-8",
    title: "Aura — AI Voice Assistant",
    description: "Android-first hands-free personal AI voice assistant with ~0.5s response latency, 5 customizable voice personas, and real-time silence detection.",
    fullDetails: "Built with React Native (Expo Router, TypeScript) and Python FastAPI integrating Whisper Large v3 Turbo ASR and Groq / Ollama Cloud LLM streaming.",
    category: "AI / ML",
    image: "/project-2.jpg",
    tags: ["React Native", "Expo", "TypeScript", "FastAPI", "Whisper ASR"],
    github: "https://github.com/Kiruthikeyan-S/friend-app",
    badgeLabel: "MOBILE AI",
  },
  {
    id: "p-9",
    title: "VisionMate AI",
    description: "Accessible mobile app assisting blind and visually impaired users with real-time obstacle detection, distance triangulation, and English/Tamil voice guidance.",
    fullDetails: "Uses on-device spatial computer vision and optical pinhole geometry to categorize obstacles into Left, Centre, and Right corridors with bilingual speech synthesis.",
    category: "Computer Vision",
    image: "/project-1.jpg",
    tags: ["React Native", "Expo", "TypeScript", "Computer Vision", "Accessibility"],
    github: "https://github.com/Kiruthikeyan-S/GGC",
    badgeLabel: "ACCESSIBILITY AI",
  },
  {
    id: "p-10",
    title: "Red Line — Blood Donation Platform",
    description: "Centralized blood donation web platform and React Native/Supabase mobile app connecting donors, patients, and hospitals with live location tracking.",
    fullDetails: "Includes donor availability management, emergency blood request dispatch, blood-group filtering, and real-time location tracking across web and mobile.",
    category: "Full-Stack Web",
    image: "/project-3.jpg",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "HTML5"],
    github: "https://github.com/Kiruthikeyan-S/Find-the-donor-app",
    demo: "https://red-line-update.onrender.com",
    badgeLabel: "LIVE APPLICATION",
  },
  {
    id: "p-11",
    title: "Sonora — Music Streaming Studio",
    description: "Full-stack music library and streaming web app featuring automatic directory indexing, ID3 tag/artwork extraction, and SHA-256 duplicate detection.",
    fullDetails: "Supports multi-format audio (.mp3, .flac, .wav, .m4a, .opus) with range-aware audio seeking, automatic artist/album mapping, and continuous queues.",
    category: "Full-Stack Web",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    tags: ["JavaScript", "React", "Node.js", "Audio Streaming"],
    github: "https://github.com/Kiruthikeyan-S/My-Music-1up",
    demo: "https://my-music-1up-qf99.vercel.app",
    badgeLabel: "FULL STACK",
  },
  {
    id: "p-12",
    title: "3D Digital Notebook",
    description: "Interactive 3D digital notebook and scrapbook web experience built with React, TypeScript, Vite, Tailwind CSS, and Motion.",
    fullDetails: "Transforms a traditional notebook into an interactive digital experience with animated 3D-style page interactions and illustrations.",
    category: "Full-Stack Web",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Kiruthikeyan-S/3d-Notebook",
    demo: "https://3d-notebook.netlify.app",
    badgeLabel: "INTERACTIVE UI",
  },
];

export const SERVICES = [
  {
    icon: "Brain",
    title: "AI Application Development",
    description: "Designing & deploying end-to-end intelligent software solutions powered by LLMs, FastAPI, machine learning, and custom APIs.",
  },
  {
    icon: "Code",
    title: "Frontend & Mobile Development",
    description: "Building fast, responsive web and mobile interfaces using React 19, React Native (Expo), TypeScript, Tailwind CSS, and Vite.",
  },
  {
    icon: "Layout",
    title: "UI/UX Design",
    description: "Crafting wireframes, high-fidelity prototypes, user flows, and scalable design systems in Figma.",
  },
  {
    icon: "Eye",
    title: "Computer Vision & OCR",
    description: "Building object detection, ID card extraction, iris biometrics, and OCR systems using YOLOv11, OpenCV, EasyOCR & RapidOCR.",
  },
  {
    icon: "Database",
    title: "Data Engineering & Analytics",
    description: "Performing automated data cleaning, schema normalization, Power BI dashboards, and trend forecasting with Python & SQL.",
  },
  {
    icon: "Smartphone",
    title: "Responsive Web & API Integration",
    description: "Ensuring pixel-perfect layouts, clean REST API integrations, testing, and production cloud deployment.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Introduction to HTML, CSS & JavaScript", issuer: "Coursera", date: "Verified" },
  { title: "Foundations: Data, Data, Everywhere", issuer: "Coursera (Google Data Analytics)", date: "Verified" },
  { title: "Power BI Essential Training", issuer: "LinkedIn Learning", date: "Verified" },
  { title: "Databases and SQL for Data Science with Python", issuer: "Coursera", date: "Verified" },
  { title: "MongoDB Certified Developer, Associate", issuer: "MongoDB", date: "Certified" },
];

export const ACHIEVEMENTS = [
  { value: 25, suffix: "+", label: "Projects Completed" },
  { value: 3, suffix: "", label: "Internships" },
  { value: 30, suffix: "+", label: "Technologies" },
  { value: 35, suffix: "+", label: "GitHub Repositories" },
  { value: 30, suffix: "+", label: "UI Designs" },
];

export const ACTIVITIES = [
  {
    title: "Finalist - Smart India Hackathon 2023",
    organization: "Velammal Engineering College",
    description: "Reached the Final Round of Smart India Hackathon 2023 for developing innovative AI software solutions.",
    type: "Hackathon",
  },
  {
    title: "Mini Project Expo 'TECH GENESIS 25'",
    organization: "Velammal Engineering College",
    description: "Showcased AI & Machine Learning projects at the annual TECH GENESIS 25 innovation expo.",
    type: "Project Expo",
  },
];

export const UI_UX_PROJECTS: UIDesign[] = [
  {
    id: "ui-1",
    title: "Tourist App",
    description: "Travel discovery mobile app concept with destination previews and smart itinerary planning.",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-2",
    title: "Cupcake Shop",
    description: "E-commerce bakery experience with interactive custom order flow.",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-3",
    title: "Healthcare Dashboard",
    description: "Clinical telemetry dashboard featuring patient vitals and structured EHR views.",
    category: "SaaS Dashboard",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-4",
    title: "Music Streaming App",
    description: "Modern audio player concept with queue visualization and mix discovery.",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-5",
    title: "Finance Dashboard",
    description: "Portfolio tracking dashboard with risk metrics and clean analytical cards.",
    category: "Fintech App",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ui-6",
    title: "Travel Booking App",
    description: "Flight, hotel & activity booking mobile interface with price alert states.",
    category: "Mobile UX",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
  },
];
