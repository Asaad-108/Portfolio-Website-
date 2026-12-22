export interface VentureItem {
  id: "assertsoft" | "devaosis";
  name: string;
  role: string;
  period: string;
  eyebrow: string;
  themeAccent: "blue" | "violet";
  description: string;
  focusAreas: string[];
  featuredProduct?: {
    name: string;
    tagline: string;
    description: string;
    url: string;
    ctaLabel: string;
  };
  verifiedLinkNote: string;
  disclaimer?: string;
}

export const venturesData: VentureItem[] = [
  {
    id: "assertsoft",
    name: "Assertsoft",
    role: "Business Development Executive",
    period: "October 2026 – Present",
    eyebrow: "Business Development & Digitalization",
    themeAccent: "blue",
    description:
      "Involved in business development, marketing, and client engagement at Assertsoft — helping local businesses adopt practical software solutions and scale through digitalization.",
    focusAreas: [
      "Business development & client engagement",
      "Marketing and opportunity discovery",
      "Technology-driven business solutions",
      "Supporting local business digitalization",
    ],
    featuredProduct: {
      name: "Tailoring ERP",
      tagline: "Featured Product",
      description:
        "A dedicated software solution designed to digitize and manage tailoring business operations.",
      url: "https://tailoring.assersoft.com",
      ctaLabel: "Visit Tailoring ERP",
    },
    verifiedLinkNote: "Verified product link provided for Tailoring ERP.",
    disclaimer:
      "Involvement focuses on business development and marketing rather than software engineering.",
  },
  {
    id: "devaosis",
    name: "Devaosis",
    role: "CEO & Founder",
    period: "November 2026 – Present",
    eyebrow: "Entrepreneurial Venture",
    themeAccent: "violet",
    description:
      "An entrepreneurial venture focused on providing value-driven solutions to startups and businesses by understanding real requirements and translating them into practical digital outcomes.",
    focusAreas: [
      "Entrepreneurship & venture direction",
      "Understanding business requirements",
      "Business development & partnerships",
      "Practical solutions for business challenges",
    ],
    verifiedLinkNote: "Public website link not yet listed.",
  },
];
