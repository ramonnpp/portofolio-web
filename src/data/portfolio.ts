// Centralized data — Ramon Putro Prakoso, Personal Portfolio

export const studioInfo = {
  brand: "ramonnpp",
  legalName: "Ramon Putro Prakoso",
  email: "ramonnpp22@gmail.com",
  tagline: "Mobile & Web Developer | Flutter, Dart & JS/HTML/CSS | Exploring modern tech.",
  description:
    "I am a software developer focused on designing and building responsive, structured, and user-centered cross-platform mobile applications as well as modern web interfaces. I care deeply about clean code architecture, design system consistency, maintainable state management, and reliable data flows.",
  status: "available",
};

export const socialLinks = {
  github: "https://github.com/ramonnpp/",
  linkedin: "https://www.linkedin.com/in/ramonnpp/",
  instagram: "https://www.instagram.com/ramonnpp_/",
  email: "ramonnpp22@gmail.com",
};

export type TechItem = {
  name: string;
  icon: string;
};

export type TechCategory = {
  category: string;
  items: TechItem[];
};

export const techStack: TechCategory[] = [
  {
    category: "Mobile & Cross-Platform",
    items: [
      { name: "Flutter", icon: "Smartphone" },
      { name: "Dart", icon: "Code2" },
      { name: "Responsive Tablet/Mobile", icon: "Layout" },
      { name: "Bluetooth Thermal Printing", icon: "Printer" },
    ],
  },
  {
    category: "Frontend & Web",
    items: [
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Paintbrush" },
      { name: "JavaScript", icon: "Zap" },
      { name: "Next.js", icon: "Triangle" },
      { name: "React", icon: "Atom" },
      { name: "Tailwind CSS", icon: "Paintbrush" },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "PHP & Laravel", icon: "Server" },
      { name: "MySQL", icon: "Database" },
      { name: "PostgreSQL / Supabase", icon: "Database" },
      { name: "Firebase Hosting", icon: "Flame" },
      { name: "REST API & RPC", icon: "Globe" },
    ],
  },
  {
    category: "Engineering & Workflow",
    items: [
      { name: "Clean Code Architecture", icon: "Network" },
      { name: "Design System Consistency", icon: "Layout" },
      { name: "State Management", icon: "GitBranch" },
      { name: "Git / GitHub", icon: "GitBranch" },
      { name: "AI-Assisted Development (Gemini, Claude)", icon: "Zap" },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  techStack: string[];
  github: string;
};

export const projects: Project[] = [
  {
    slug: "fudops-app",
    title: "FudOps App",
    subtitle: "F&B Point of Sale Application",
    category: "Mobile / Web App",
    description:
      "A point-of-sale application for food and beverage operations, built to handle day-to-day ordering workflows.",
    techStack: ["Flutter", "Dart"],
    github: "https://github.com/ramonnpp/fudops_app",
  },
  {
    slug: "erp-gamamulti-mobile-v2",
    title: "ERP Gamamulti Mobile V2",
    subtitle: "Mobile ERP Application",
    category: "Mobile App",
    description:
      "A mobile ERP application, the second version of a mobile client for business management workflows.",
    techStack: ["Flutter", "Dart"],
    github: "https://github.com/ramonnpp/erp-gamamulti-mobile-v2",
  },
  {
    slug: "pendataan-narapidana",
    title: "Pendataan Narapidana",
    subtitle: "Inmate Data Management",
    category: "Web / Data App",
    description:
      "An application for recording and managing inmate data.",
    techStack: [],
    github: "https://github.com/ramonnpp/Pendataan_Narapidana",
  },
  {
    slug: "carepill",
    title: "CarePill",
    subtitle: "Medication Care Application",
    category: "Mobile App",
    description:
      "An application focused on helping users keep track of their medication routines.",
    techStack: [],
    github: "https://github.com/ramonnpp/CarePill",
  },
];
