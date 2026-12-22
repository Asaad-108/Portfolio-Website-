export type ExperienceTrack = "engineering" | "business" | "founder";

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  duration: string;
  track: ExperienceTrack;
  trackLabel: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  featuredProduct?: {
    name: string;
    description: string;
    url: string;
  };
  note?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "devaosis",
    organization: "Devaosis",
    position: "CEO & Founder",
    duration: "November 2026 – Present",
    track: "founder",
    trackLabel: "Entrepreneurship",
    summary:
      "Providing value-driven solutions to startups and businesses through practical technology and clear requirement analysis.",
    responsibilities: [
      "Leading entrepreneurial direction and business development initiatives.",
      "Understanding business requirements and framing practical digital solutions.",
      "Focusing on technology-driven solutions tailored to real business challenges.",
      "Connecting technical problem-solving with sustainable business value for startups and businesses.",
    ],
    skills: [
      "Entrepreneurship",
      "Business Development",
      "Technology-Driven Solutions",
      "Requirements Analysis",
      "Problem Solving",
    ],
  },
  {
    id: "assertsoft",
    organization: "Assertsoft",
    position: "Business Development Executive",
    duration: "October 2026 – Present",
    track: "business",
    trackLabel: "Business Development & Marketing",
    summary:
      "Business development and marketing involvement focused on client engagement and helping local businesses scale through digitalization.",
    responsibilities: [
      "Driving business development and marketing outreach efforts.",
      "Managing client engagement and identifying new business opportunities.",
      "Supporting technology-driven business solutions aligned with operational needs.",
      "Helping local businesses scale through practical digitalization.",
    ],
    skills: [
      "Business Development",
      "Marketing",
      "Client Engagement",
      "Opportunity Identification",
      "Business Digitalization",
    ],
    featuredProduct: {
      name: "Tailoring ERP",
      description:
        "A software solution for digitizing and managing tailoring business operations.",
      url: "https://tailoring.assersoft.com",
    },
    note: "Business development and marketing role (non-engineering position).",
  },
  {
    id: "aiformax",
    organization: "AiforMAX",
    position: "Associate Software Engineer",
    duration: "March 2026 – September 2026",
    track: "engineering",
    trackLabel: "Software Engineering",
    summary:
      "Full-stack engineering across modern JavaScript services, REST APIs, authentication, and backend workflows.",
    responsibilities: [
      "Building full-stack applications using Node.js, Express.js, React.js and MongoDB.",
      "Developing and integrating REST APIs.",
      "Implementing authentication and backend services.",
      "Delivering features and resolving application issues.",
      "Collaborating with the development team.",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "React.js",
      "MongoDB",
      "REST APIs",
      "Authentication",
      "Backend Services",
    ],
  },
  {
    id: "maqminds",
    organization: "Maqminds",
    position: "Junior Software Engineer",
    duration: "February 2025 – September 2025",
    track: "engineering",
    trackLabel: "Software Engineering",
    summary:
      "Building client applications and database-backed workflows in close collaboration with senior developers.",
    responsibilities: [
      "Developing client applications using Retool, JavaScript and SQL.",
      "Implementing business logic and database operations.",
      "Developing application features.",
      "Collaborating with senior developers on debugging and testing.",
    ],
    skills: [
      "Retool",
      "JavaScript",
      "SQL",
      "Business Logic",
      "Database Operations",
      "Debugging & Testing",
    ],
  },
];
