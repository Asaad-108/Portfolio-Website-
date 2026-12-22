export type SkillIconKey =
  | "server"
  | "layout"
  | "smartphone"
  | "brain"
  | "code"
  | "cpu"
  | "wrench";

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  icon: SkillIconKey;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Development",
    shortLabel: "Backend",
    description: "Server-side services, RESTful APIs, authentication, and data persistence.",
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication Flows",
      "MongoDB",
      "SQL",
      "Firebase",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    shortLabel: "Frontend",
    description: "Responsive interfaces, component architecture, and API integration.",
    icon: "layout",
    skills: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
      "API Integration",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    shortLabel: "Mobile",
    description: "Native Android applications backed by structured layouts and Firebase.",
    icon: "smartphone",
    skills: [
      "Android",
      "Java",
      "Kotlin",
      "XML",
      "Firebase",
      "Firestore",
      "RecyclerView",
    ],
  },
  {
    id: "ai-cv",
    title: "AI & Computer Vision",
    shortLabel: "AI & CV",
    description: "Image processing pipelines and foundational computer vision workflows.",
    icon: "brain",
    skills: [
      "Python",
      "OpenCV",
      "Image Processing",
      "Computer Vision Fundamentals",
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    shortLabel: "Languages",
    description: "General-purpose, web, mobile, and systems programming languages.",
    icon: "code",
    skills: [
      "JavaScript",
      "TypeScript",
      "Java",
      "Python",
      "C++",
      "Kotlin",
    ],
  },
  {
    id: "cs-core",
    title: "Core Computer Science",
    shortLabel: "CS Core",
    description: "Foundational engineering principles applied across software projects.",
    icon: "cpu",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Problem Solving",
      "Database Design",
    ],
  },
  {
    id: "tools",
    title: "Tools & Practices",
    shortLabel: "Tools",
    description: "Day-to-day engineering workflow, testing, debugging, and collaboration.",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "Android Studio",
      "VS Code",
      "Postman",
      "Debugging",
      "Agile Methodology",
      "Documentation",
      "Software Testing",
    ],
  },
];
