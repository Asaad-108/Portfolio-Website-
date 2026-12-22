export type ProjectCategory =
  | "AI / Full Stack"
  | "Android Development"
  | "AI / Computer Vision"
  | "Programming Languages";

export type ProjectPreviewVariant =
  | "mashhoor"
  | "resume-analyzer"
  | "career-craft"
  | "facial-landmarks"
  | "paklang";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  previewVariant: ProjectPreviewVariant;
  previewLabel: string;
  problem: string;
  solution: string;
  implementation: string[];
  highlights: string[];
  /** Only populate verified repository URLs. Leave null when unavailable. */
  githubUrl: string | null;
  /** Only populate verified live demo URLs. Leave null when unavailable. */
  liveUrl: string | null;
  index: string;
}

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI / Full Stack",
  "Android Development",
  "AI / Computer Vision",
  "Programming Languages",
];

export const projectsData: ProjectItem[] = [
  {
    slug: "mashhoor",
    index: "01",
    title: "Mashhoor",
    category: "AI / Full Stack",
    shortDescription:
      "AI-powered influencer marketing platform designed for influencer discovery, campaign management and business outreach.",
    fullDescription:
      "Mashhoor brings influencer discovery, structured campaign management, and business outreach into a single full-stack web platform built with TypeScript and the MERN stack.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "TypeScript",
    ],
    previewVariant: "mashhoor",
    previewLabel: "Conceptual Interface Preview — Not a live screenshot",
    problem:
      "Businesses running influencer marketing campaigns often juggle scattered spreadsheets, manual discovery, and inconsistent outreach workflows across multiple channels, making it difficult to coordinate campaigns effectively.",
    solution:
      "Designed a unified, AI-assisted marketing platform that streamlines discovering relevant influencers, organizing campaign details, and managing business outreach in one structured workspace.",
    implementation: [
      "Structured full-stack architecture using Node.js, Express.js, and MongoDB for data persistence and API endpoints.",
      "Built a responsive React.js and TypeScript frontend for campaign workflows, discovery views, and outreach interfaces.",
      "Designed modular REST API routes separating influencer profiles, campaign entities, and outreach tracking.",
      "Applied TypeScript typing across application modules to keep data models predictable and maintainable.",
    ],
    highlights: [
      "Influencer discovery workflow",
      "Campaign planning and management",
      "Structured business outreach flow",
      "Type-safe full-stack MERN + TypeScript foundation",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "ai-resume-analyzer",
    index: "02",
    title: "AI Resume Analyzer",
    category: "AI / Full Stack",
    shortDescription:
      "An AI-powered resume screening application that analyzes resumes against job descriptions using an automated evaluation workflow.",
    fullDescription:
      "AI Resume Analyzer automates the initial comparison between candidate resumes and target job descriptions, helping structure screening criteria into a repeatable web workflow built on the MERN stack.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    previewVariant: "resume-analyzer",
    previewLabel: "Conceptual Interface Preview — Not a live screenshot",
    problem:
      "Manually reviewing resumes against job descriptions is time-consuming and inconsistent, especially when evaluating alignment across technical requirements and role expectations.",
    solution:
      "Created an automated resume screening application that accepts resume content alongside a job description and evaluates relevance through a structured analysis workflow.",
    implementation: [
      "Developed the backend service with Node.js and Express.js to orchestrate resume processing and evaluation requests.",
      "Persisted analysis records and job description inputs with MongoDB.",
      "Built an interactive React.js interface for submitting resumes, viewing structured feedback, and navigating evaluation states.",
      "Implemented clear input validation and error handling across the submission flow.",
    ],
    highlights: [
      "Resume-to-job-description comparison workflow",
      "Automated evaluation pipeline",
      "Clean full-stack MERN architecture",
      "Structured screening feedback presentation",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "career-craft",
    index: "03",
    title: "Career Craft",
    category: "Android Development",
    shortDescription:
      "Android recruitment application enabling secure authentication, real-time job posting and application management.",
    fullDescription:
      "Career Craft is a native Android recruitment application built with Java and Firebase, bringing authenticated user flows, live job listings, and application tracking to mobile devices.",
    technologies: ["Java", "Android", "Firebase"],
    previewVariant: "career-craft",
    previewLabel: "Conceptual Interface Preview — Not a live screenshot",
    problem:
      "Job seekers and recruiters benefit from lightweight mobile workflows that keep postings synchronized in real time without relying exclusively on desktop portals.",
    solution:
      "Engineered a native Android app supporting secure user authentication, real-time job posting updates, and organized application management backed by Firebase services.",
    implementation: [
      "Built native Android screens and navigation flows in Java with structured XML layouts and RecyclerView-based lists.",
      "Integrated Firebase Authentication for secure sign-up, login, and session handling.",
      "Connected real-time database updates so new job postings and application statuses reflect immediately.",
      "Separated recruiter and applicant actions to keep recruitment workflows clear and accessible on mobile screens.",
    ],
    highlights: [
      "Secure Firebase authentication",
      "Real-time job posting synchronization",
      "Mobile application management workflow",
      "Native Android UI built with Java",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "facial-landmark-detection",
    index: "04",
    title: "Facial Landmark Detection",
    category: "AI / Computer Vision",
    shortDescription:
      "Computer vision application implementing real-time facial landmark detection.",
    fullDescription:
      "A Python and OpenCV computer vision project focused on detecting and plotting key facial landmarks in real time using core image processing techniques.",
    technologies: ["Python", "OpenCV", "Image Processing"],
    previewVariant: "facial-landmarks",
    previewLabel: "Conceptual Geometry Preview — Not a live screenshot",
    problem:
      "Extracting structured geometric information from live video streams requires reliable frame processing pipelines capable of identifying facial regions and key coordinates with low latency.",
    solution:
      "Implemented a real-time computer vision pipeline in Python using OpenCV to process incoming video frames, locate facial regions, and render detected landmark coordinates smoothly.",
    implementation: [
      "Captured and preprocessed live video frames in Python using OpenCV image processing routines.",
      "Converted frame color spaces and normalized inputs to improve detection stability.",
      "Mapped facial landmark coordinates onto each processed frame in real time for visual inspection.",
      "Structured the detection script for clear readability and straightforward experimentation.",
    ],
    highlights: [
      "Real-time frame-by-frame processing",
      "Facial region and landmark coordinate mapping",
      "Built with Python and OpenCV",
      "Practical foundation in computer vision pipelines",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "paklang",
    index: "05",
    title: "PakLang",
    category: "Programming Languages",
    shortDescription:
      "Custom programming language lexical analyzer implementing tokenization and file parsing techniques.",
    fullDescription:
      "PakLang is a C++ lexical analyzer built to explore the fundamentals of compiler front-ends, turning custom language source files into structured token streams through deterministic scanning and parsing logic.",
    technologies: ["C++"],
    previewVariant: "paklang",
    previewLabel: "Conceptual Tokenization Preview — Not a live screenshot",
    problem:
      "Understanding how programming languages interpret source code requires building the foundational stage that reads raw character streams and classifies meaningful syntactic units.",
    solution:
      "Developed a custom lexical analyzer in C++ capable of reading source files, scanning character sequences, classifying tokens, and handling structured file parsing.",
    implementation: [
      "Implemented file I/O and character-stream scanning routines in standard C++.",
      "Defined token classification rules for keywords, identifiers, literals, operators, and delimiters.",
      "Handled line tracking, whitespace skipping, and structured token emission for downstream inspection.",
      "Applied object-oriented design and core data structures to keep the lexer modular.",
    ],
    highlights: [
      "Custom source-language tokenization",
      "File parsing and character stream scanning",
      "Structured token classification pipeline",
      "Implemented from first principles in C++",
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
