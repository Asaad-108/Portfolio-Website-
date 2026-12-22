export const siteConfig = {
  name: "Muhammad Asaad",
  shortName: "MA",
  roleLine: "Software Engineer | Entrepreneur | Business Development",
  rotatingRoles: [
    "Software Engineer",
    "Entrepreneur",
    "Business Development Executive",
    "Product-Minded Builder",
  ],
  location: "Lahore, Pakistan",
  availability: "Open to Software Engineering Roles & Business Collaborations",
  headline: "I Build Digital Products That Move Businesses Forward.",
  supportingHeadline:
    "I combine software engineering, product thinking and business development to turn ideas and real-world problems into digital solutions.",
  email: "muhammad.asaad010@gmail.com",
  phone: "+92 315 4325445",
  phoneHref: "tel:+923154325445",
  emailHref: "mailto:muhammad.asaad010@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/muhammad-asaad-70952028a/",
    github: "https://github.com/Asaad-108",
  },
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Central Punjab",
    period: "2022–2026",
  },
  about: {
    lead: "I work at the intersection of engineering execution and business growth — building software that solves practical problems and understanding the people and markets that rely on it.",
    paragraphs: [
      "I am completing a Bachelor of Science in Computer Science at the University of Central Punjab (2022–2026). My engineering background spans full-stack web development with Node.js, Express.js, React.js, MongoDB, and SQL, Android application development with Java, Kotlin, and Firebase, and applied AI and computer vision projects using Python and OpenCV.",
      "Alongside software development, I have built hands-on experience in business development and entrepreneurship — working directly on client engagement, marketing, and identifying ways technology can digitize real business operations, including founding Devaosis to provide practical, value-driven solutions to startups and businesses.",
      "That combination shapes how I approach every project: technical choices stay anchored to clear requirements, maintainable architecture, and real business utility rather than complexity for its own sake.",
    ],
    pillars: [
      {
        title: "Full-Stack & Mobile Engineering",
        description:
          "Web applications, REST APIs, database operations, authentication flows, and native Android development grounded in core CS fundamentals.",
      },
      {
        title: "AI & Applied Problem Solving",
        description:
          "AI-powered workflows, computer vision applications with OpenCV, and language-level tooling such as lexical analysis in C++.",
      },
      {
        title: "Business Development & Entrepreneurship",
        description:
          "Client engagement, requirement discovery, digitalization strategy, and venture building through Assertsoft and Devaosis.",
      },
    ],
  },
  seo: {
    title: "Muhammad Asaad — Software Engineer, Entrepreneur & Business Development",
    description:
      "Portfolio of Muhammad Asaad, a Software Engineer, Entrepreneur, and Business Development Executive based in Lahore, Pakistan. Building full-stack applications, AI-powered products, and practical digital solutions for businesses.",
    keywords: [
      "Muhammad Asaad",
      "Software Engineer",
      "Entrepreneur",
      "Business Development",
      "Lahore Pakistan",
      "Full Stack Developer",
      "MERN Stack",
      "Android Developer",
      "Devaosis",
      "Assertsoft",
    ],
  },
  navLinks: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Ventures", href: "/#ventures" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
  inquiryTypes: [
    "Software Development",
    "Business Collaboration",
    "Career Opportunity",
    "General Inquiry",
  ] as const,
} as const;

export type InquiryType = (typeof siteConfig.inquiryTypes)[number];
