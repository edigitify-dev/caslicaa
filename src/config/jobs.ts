export type JobOpening = {
  updatedAt?: string | Date;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  descriptionPdfUrl?: string | null;
  responsibilities: string[];
  requirements: string[];
};

export const jobOpenings: JobOpening[] = [
  {
    slug: "design-rd-engineer",
    title: "Design & R&D Engineer",
    department: "Design & R&D Engineering",
    location: "Delhi NCR, India",
    type: "Full-time",
    summary:
      "Size and design dehumidification, AHU and dry-room systems for pharma, EV and industrial clients, and help push our rotor and controls technology forward.",
    responsibilities: [
      "Design dehumidification, AHU and air-handling systems from client RH and load requirements",
      "Translate designs into build-ready specifications for manufacturing",
      "Support R&D work on rotor and controls technology alongside our technology partners",
      "Review installed systems against design intent and feed learnings back into future designs",
    ],
    requirements: [
      "Bachelor's degree in Mechanical, HVAC or a related engineering discipline",
      "Comfortable with psychrometrics, load calculations and HVAC design fundamentals",
      "Strong communication skills for working directly with clients and manufacturing",
    ],
  },
  {
    slug: "manufacturing-assembly-engineer",
    title: "Manufacturing & Assembly Engineer",
    department: "Manufacturing & Assembly",
    location: "Delhi NCR, India",
    type: "Full-time",
    summary:
      "Fabricate, assemble and test dehumidification and air-handling systems at our Delhi NCR facility, holding the line on quality from first weld to dispatch.",
    responsibilities: [
      "Oversee fabrication and assembly of systems against engineering drawings",
      "Run quality checks and functional testing before dispatch",
      "Coordinate with design engineering on build feasibility and tolerances",
      "Maintain a safe, organised production floor",
    ],
    requirements: [
      "Diploma or degree in Mechanical Engineering, or equivalent hands-on experience",
      "Experience in sheet metal, fabrication or HVAC equipment assembly",
      "Comfortable reading engineering drawings and specifications",
    ],
  },
  {
    slug: "service-field-engineer",
    title: "Service & Field Engineer",
    department: "Service & Field Engineering",
    location: "Pan-India travel",
    type: "Full-time",
    summary:
      "Commission installations and support clients on-site across India, keeping systems running the way they were designed to.",
    responsibilities: [
      "Commission newly installed systems at client sites across India",
      "Diagnose and resolve field issues, coordinating with design engineering when needed",
      "Train client facility teams on system operation and basic maintenance",
      "Document service visits and feed recurring issues back into design",
    ],
    requirements: [
      "Diploma or degree in Mechanical or Electrical Engineering, or equivalent field experience",
      "Willingness to travel extensively across India",
      "Strong troubleshooting skills and comfort working independently on-site",
    ],
  },
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    department: "Sales & Business Development",
    location: "Delhi NCR, India",
    type: "Full-time",
    summary:
      "Help industries diagnose their actual moisture problem and connect them with the right engineered solution.",
    responsibilities: [
      "Identify and qualify new business opportunities across target industries",
      "Work with engineering to scope the right system for each client's requirement",
      "Manage the sales cycle from first enquiry through to order",
      "Build long-term relationships with clients and channel partners",
    ],
    requirements: [
      "2+ years in B2B sales, ideally in industrial equipment or engineered solutions",
      "Comfortable discussing technical requirements with engineering and technical clients",
      "Based in or willing to relocate to Delhi NCR",
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobOpenings.find((job) => job.slug === slug);
}
