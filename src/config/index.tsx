import type { StaticImageData } from "next/image";
import { ReactNode } from "react";
import { Building2, Heart, Laptop, Server, Users } from "lucide-react";
import portrait from "@/assets/brian.webp";

// ─── Types ───────────────────────────────────────────────────────────────────

/** The colours a form comes in. */
export type Paper = "white" | "canary" | "pink" | "blue" | "green";

export type SocialLink = {
  url: string;
  ariaLabel: string;
};

export type SocialLinks = {
  github: SocialLink;
  githubOrg: SocialLink;
  linkedin: SocialLink;
};

export interface Contact {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}

/** Opens a prefilled email, or a link. */
export type ContactAction =
  | { label: string; email: { subject: string; body: string } }
  | { label: string; href: string };

/** One way to get in touch, written for one kind of visitor. */
export interface ContactRoute {
  /** Anchor on the home page, so other sections can link straight to it. */
  id: string;
  audience: string;
  pitch: string;
  paper: Paper;
  actions: ContactAction[];
  /** A nudge for whoever is still unsure, under the buttons. */
  note?: string;
}

export interface Education {
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
  logo: string;
  grades?: {
    subject: string;
    grade: string;
    year: string;
  }[];
}

export interface Skills {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Testimonial {
  name: string;
  image: string;
  title: string;
  quote: string;
  company?: string;
}

export interface TechStack {
  title: string;
  src: string;
}

export interface TechStacks {
  title: string;
  items: TechStack[];
}

export interface ReadingItem {
  tag: "Reading" | "Recent" | "Bookmarked" | "Listening";
  title: string;
  by: string;
  note: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  title: string;
  oneLiner?: string;
  subtitle: string;
  description: string;
  bullets: string[];
  /** Results stated in the bullets, shown large on the project page. */
  metrics?: Metric[];
  date?: string;
  image?: string | null;
  tags?: string[];
  /** Projects with a slug get their own page at /work/<slug>. */
  slug?: string;
  /** Who the work was for, when that isn’t the employer. */
  client?: string;
  company?: string;
  link?: {
    label: string;
    href: string;
  };
  position?: string;
  startDate?: string;
  endDate?: string;
}

export interface Experience {
  title: string;
  /** The title on record, when it differs. Background checks compare it. */
  officialTitle?: string;
  description: string;
  company?: string;
  /** What people call the company. */
  shortName?: string;
  /** Who the company placed you with, as it reads after "For". */
  clients?: string;
  location?: string;
  type: "fulltime" | "contract" | "internship" | "freelance";
  isPersonalProject?: boolean;
  bullets?: string[];
  startDate: string;
  endDate: string;
  projects?: Project[];
}

export interface Capability {
  title: string;
  description: string;
  /** Slugs of the projects that back this up. */
  evidence: string[];
}

export interface StackGroup {
  title: string;
  items: string[];
}

export type Config = {
  name: string;
  fullName: string;
  /** Your title, as the browser tab, the badge and search engines show it. */
  jobTitle: string;
  siteUrl: string;
  location: string;
  availability: string;
  /** The tech a recruiter scans for, shown first on the home page. */
  coreStack: string[];
  /** A portrait cut out of its background. Initials stand in without one. */
  photo?: StaticImageData;
  /** What you are doing these days. The home page shows the first two. */
  now: string[];
  contactEmail: string;
  hero: {
    title: string;
    tagline: string;
    subtitle: string;
    /** Slugs of the projects whose first result the intro shows. */
    proof: string[];
    backgroundImage?: string;
    resume?: string;
  };
  social: SocialLinks;
  projects: Experience[];
  education: {
    items: Education[];
    title: string;
    subtitle: string;
  };
  skills: {
    items: Skills[];
    title: ReactNode;
    description: ReactNode;
  };
  testimonials: {
    items: Testimonial[];
    title: string;
    subtitle: string;
  };
  capabilities: Capability[];
  techStack: TechStacks;
  stackGroups: StackGroup[];
  /** Tech in use that no project page names, so it carries no project count. */
  alsoUse: string[];
  reading: {
    items: ReadingItem[];
    title: string;
    subtitle: string;
  };
  contact: Contact;
  contactRoutes: ContactRoute[];
};

// ─── Configuration ────────────────────────────────────────────────────────────

const RESUME_PDF =
  "https://docs.google.com/document/d/1qj4EhG42piCUoxsSuMbtL-u8RW4Q9pyy/export?format=pdf";
const LINKEDIN = "https://www.linkedin.com/in/dinhnguyenpham/";

export const config: Config = {
  name: "Brian",
  fullName: "Dinh Nguyen (Brian) Pham",
  jobTitle: "Solutions architect",
  siteUrl: "https://dinhnguyenpham.vercel.app",
  location: "Victoria, BC",
  availability: "currently hired at CGI",
  coreStack: ["Harness engineering", "LLMs (Claude, OpenAI)", "API design", ".NET", "Azure", "AWS", "Microsoft Fabric", "Terraform", "OpenShift", "TypeScript"],
  photo: portrait,
  now: [
    "Modernizing a system for the cloud",
    "Building an AI analytics platform",
    "Side quest: indie SaaS",
  ],
  contactEmail: "nguyenphamswork@gmail.com",

  hero: {
    title: "Hi, I’m Brian!",
    tagline: "Solutions architect for cloud and AI engineering.",
    subtitle:
      "Over 4 years in public-sector software. I propose, design and deliver modernization: the architecture, the AI agents that speed it up, the harness that keeps people in charge of them, and the team that builds it.",
    proof: ["agentic-development-platform", "application-support-harness", "icbc-modernization"],
    backgroundImage: "/hero.png",
    resume: RESUME_PDF,
  },

  social: {
    github: {
      url: "https://github.com/npham49",
      ariaLabel: "GitHub",
    },
    githubOrg: {
      url: "https://github.com/bphamo",
      ariaLabel: "GitHub org",
    },
    linkedin: {
      url: LINKEDIN,
      ariaLabel: "LinkedIn",
    },
  },

  // ── Projects / Experience ──────────────────────────────────────────────────

  projects: [
    {
      title: "Indie Hacker",
      description:
        "I built a few side projects to learn new technologies and improve my skills.",
      startDate: "Sep 2022",
      endDate: "Present",
      type: "freelance",
      isPersonalProject: true,
      projects: [
        {
          title: "eVault",
          subtitle: "Frontend Developer",
          description: "A secure and private password manager",
          bullets: [
            "Built a secure and private password manager using Next.js, Tailwind CSS, and TypeScript",
          ],
          tags: [
            "Next.js",
            "React",
            "FastAPI",
            "PostgreSQL",
            "Docker",
            "Tailwind CSS",
            "TypeScript",
          ],
        },
        {
          title: "FlowyForms",
          subtitle: "Full Stack Developer",
          description: "A platform for creating and sharing forms",
          bullets: [
            "Built a platform for creating and sharing forms using Laravel and React",
          ],
          tags: ["Laravel", "React", "PostgreSQL", "Tailwind CSS", "TypeScript"],
        },
      ],
    },
    {
      title: "Solutions Architect",
      officialTitle: "System Architect",
      company: "CGI Information Systems and Management Consultants",
      shortName: "CGI",
      clients: "ICBC and other public-sector clients",
      description:
        "I lead the architecture of modernization work for ICBC, and engineer AI harnesses and platforms for public-sector clients.",
      startDate: "Jan 2026",
      endDate: "Present",
      type: "fulltime",
      isPersonalProject: false,
      projects: [
        {
          title: "ICBC Modernization",
          slug: "icbc-modernization",
          client: "ICBC",
          metrics: [{ value: "20", label: "people led at peak" }],
          subtitle: "Solutions Architect",
          description:
            "Leading architecture, development and QA on a system that handles millions of business-critical transactions a month, with security designed in.",
          bullets: [
            "Lead the architecture, from proposal to delivery: cloud APIs, web applications and the integrations between them",
            "Head development and QA, leading a team of 20 developers, QA, business analysts and architects at its peak",
            "Designed security and privacy in from the start",
            "Set the API standards the team follows",
            "Lead design decisions, and present them to executives and boards",
            "Plan the work, project the spending, coordinate with vendors, mentor developers and take part in hiring",
            "Write the Terraform for most of the services",
          ],
          tags: ["API design", "Security design", "Integration", "Terraform"],
        },
        {
          title: "Agentic Development Platform",
          slug: "agentic-development-platform",
          metrics: [{ value: "~60%", label: "less effort per story" }],
          subtitle: "Solutions Architect",
          description:
            "AI agents draft requirements, user stories, code and tests inside a harness, with a person approving. That cut my team’s effort per story by around 60%.",
          bullets: [
            "Built an AI agent harness with my team, where agents draft requirements, user stories, code and test cases",
            "Created agents, sub-agents and skills for development and QA, and built them into the harness",
            "Chose a person in the loop over agents that act with no approval: mine act within limits, and improve from every decision people make",
            "Aimed the harness at fewer errors, less manual work, and letting people do what wasn’t possible before AI",
            "Designed the guardrails: what an agent must do, and where a person has to decide. They support people, and don’t replace them",
            "Built a QA harness that drafts test cases, compares the results, and files defects with suggested fixes",
            "Designed a documentation harness that keeps refining documents from the comments people leave in them",
            "Trained my team of 20 to use it, and cut the effort per story by around 60%, compared with doing the same work by hand",
            "What we bring to other clients is the framework itself, now being adopted as an enterprise platform",
          ],
          tags: ["Harness engineering", "AI agents", "Human in the loop", "Test automation"],
        },
        {
          title: "Agentic Analytics Platform",
          slug: "agentic-analytics-platform",
          subtitle: "Solutions Architect",
          description:
            "Ask a question about your data, and get an answer that knows what your business terms mean.",
          bullets: [
            "Building an AI platform that connects to an organization’s data and uses its semantic model to answer questions and raise alerts",
            "Building an automatic ontology layer, so the answers use the organization’s own business terms",
            "Working in Microsoft Fabric, with data agents, semantic models and a lakehouse",
            "Extending the same harness into an AIOps platform",
          ],
          tags: ["AI engineering", "Microsoft Fabric", "Fabric data agents", "Semantic models", "Lakehouse", "AIOps"],
        },
        {
          title: "Application Support Harness",
          slug: "application-support-harness",
          metrics: [{ value: "1,000+", label: "fixes applied a month" }],
          subtitle: "Solutions Architect",
          description:
            "AI agents apply over 1,000 package updates and code fixes a month inside a harness, with a person approving what matters, to keep public-sector applications secure and up to date.",
          bullets: [
            "Built an AI agent harness for operational support (AMS). It applies over 1,000 routine fixes a month to public-sector applications: package updates, and automated code changes that resolve vulnerabilities",
            "Kept a person in the loop to approve what matters",
            "Added portfolio management across the applications it supports",
          ],
          tags: ["Harness engineering", "AI agents", "Vulnerability management"],
        },
        {
          title: "Code Fests and RFPs",
          slug: "code-fests",
          client: "ICBC, BC Assessment and BC Transit",
          metrics: [
            { value: "40+", label: "people coached" },
            { value: "3", label: "one-day code fests" },
          ],
          subtitle: "Coach and Solutions Architect",
          description:
            "Three company teams. One day each. A live demo by the end.",
          bullets: [
            "Coached over 40 people across 3 code fests: ICBC, BC Assessment and BC Transit",
            "Each one puts everyone in one room with one goal, one day to reach it, and a live demo at the end",
            "Teach architecture, web development and AI enablement at those events",
            "Helped win multi-million-dollar requests for proposals (RFPs), as one of the writers",
          ],
          tags: ["Coaching", "AI enablement", "RFPs"],
        },
      ],
    },
    {
      title: "Intermediate Full Stack Developer",
      company: "CGI Information Systems and Management Consultants",
      shortName: "CGI",
      clients: "the Ministry of Health and the Ministry of Social Development",
      description:
        "I worked as a full stack developer at CGI Information Systems and Management Consultants.",
      startDate: "Mar 2024",
      endDate: "Dec 2025",
      type: "fulltime",
      isPersonalProject: false,
      projects: [
        {
          title: "MEDIS Platform",
          slug: "medis-platform",
          client: "Ministry of Health",
          metrics: [
            { value: "2 h", label: "of daily data entry removed for the Ministry of Health" },
          ],
          subtitle: "Full Stack Developer",
          description:
            "Modernized financial reporting systems for the Ministry of Health.",
          bullets: [
            "Led development of a Vue and Express.js tool that produces financial Excel reports securely and automatically, eliminating 2 hours of daily data entry and validation",
            "Built a role-based access control service in Vue and Express.js, for Health Authority employees across BC",
            "Designed the PostgreSQL database and the Node.js REST APIs behind it",
            "Worked with a cross-functional team to modernize Excel-based financial reporting with web forms and automated data pipelines, so it is easier to use, faster and more secure",
          ],
          tags: [
            "Vue.js",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Tailwind CSS",
            "TypeScript",
          ],
        },
        {
          title: "AMS Operational Support",
          slug: "ams-operational-support",
          client: "Ministry of Health",
          subtitle: "Platform Developer",
          description:
            "Kept the Ministry of Health’s applications running, within their service level agreement (SLA).",
          bullets: [
            "Handled operational support for the Ministry of Health’s applications, meeting the service level agreement (SLA)",
            "Handled outages, and set up monitoring and alerts",
            "Deployed Node.js applications on Kubernetes with Helm charts, and cut image sizes with multi-stage Docker builds",
            "Worked on scaling, security and high availability for those deployments",
            "Designed and built the CI/CD pipelines with GitHub Actions and Docker",
          ],
          tags: [
            "TypeScript",
            "Node.js",
            "Kubernetes",
            "OpenShift",
            "Helm",
            "AWS",
            "Docker",
            "PostgreSQL",
            "GitHub Actions",
          ],
        },
        {
          title: "Web-based Test Automation",
          slug: "test-automation",
          client: "Ministry of Social Development",
          subtitle: "QA and Platform Developer",
          description:
            "Web-based test automation for the Ministry of Social Development and Poverty Reduction.",
          bullets: [
            "Developed and maintained a web-based test automation platform using Playwright, TypeScript, and Node.js, enabling automated testing of Ministry applications",
            "Maintained Helm charts for the platform, ensuring smooth deployment and updates",
            "Implemented CI pipelines with Jenkins to automate regression testing processes",
          ],
          tags: ["Playwright", "TypeScript", "Node.js", "Helm", "Jenkins"],
        },
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Government of British Columbia",
      description:
        "I worked as a full stack developer for the WorkBC branch of the Ministry of Social Development and Poverty Reduction.",
      startDate: "Jan 2023",
      endDate: "Mar 2024",
      type: "fulltime",
      isPersonalProject: false,
      projects: [
        {
          title: "WorkBC Wage Subsidy",
          slug: "workbc-wage-subsidy",
          metrics: [
            { value: "85%", label: "unit test coverage on the Express.js APIs" },
          ],
          subtitle: "Full Stack Developer",
          description:
            "Grant management system for the WorkBC Wage Subsidy program.",
          bullets: [
            "Coded a grant management web application in React and Express.js to support the Wage Subsidy initiative, enabling BC business owners to apply and receive subsidies for their employees post-COVID19",
            "Implemented UI/UX flow for the grant management web application",
            "Wrote Jest unit tests for Express.js APIs, achieving 85% coverage",
            "Implemented OAuth 2.0 with Keycloak on a Node.js API, allowing businesses in BC to log in with their BCeID and BC Services Card",
            "Implemented a queue-based email sending system from scratch to send email notifications to business owners",
            "Used that queue to run automated feedback surveys for WorkBC clients, and worked with University of Saskatchewan researchers on A/B testing them",
          ],
          tags: [
            "React",
            "Express.js",
            "PostgreSQL",
            "Node.js",
            "Keycloak",
            "Node-Cron",
            "Tailwind CSS",
            "TypeScript",
            "Jest",
          ],
        },
        {
          title: "WorkBC Mobile App",
          slug: "workbc-mobile-app",
          metrics: [
            { value: "−70%", label: "hot reload time" },
            { value: "−25%", label: "RAM usage" },
          ],
          subtitle: "Full Stack Developer",
          description: "Mobile application for public access to WorkBC Services",
          bullets: [
            "Upgraded the WorkBC mobile app from React Native 0.59 to 0.64, cutting RAM usage by 25% and hot reload time by 70%",
          ],
          tags: ["React Native", "React", "JavaScript"],
        },
      ],
    },
    {
      title: "Full Stack Developer Co-op",
      company: "Government of British Columbia",
      description:
        "I worked as a full stack developer for the Ministry of Social Development and Poverty Reduction.",
      startDate: "Sep 2022",
      endDate: "Dec 2022",
      type: "internship",
      isPersonalProject: false,
      projects: [
        {
          title: "WorkBC Extranet",
          slug: "workbc-extranet",
          subtitle: "Full Stack Developer",
          description:
            "Extranet for WorkBC staff to manage applications and services",
          bullets: [
            "Developed interactive React components and visual diagrams in a web application for WorkBC contractors, enabling a user-friendly view into Ministry processes",
            "Developed user-friendly React dashboards for Ministry executives, providing clear, real-time visibility into ongoing project statuses to support decision-making",
            "Wrote Jest unit tests for React components and GitHub Actions CI/CD pipelines",
          ],
          tags: ["React", "JavaScript", "Jest", "GitHub Actions"],
        },
      ],
    },
  ],

  // ── Education ─────────────────────────────────────────────────────────────

  education: {
    title: "Education Journey",
    subtitle: "The foundation of my knowledge and experiences",
    items: [
      {
        school: "University of Victoria",
        degree: "Bachelor of Science in Computer Science",
        startDate: "2019",
        endDate: "2026",
        description:
          "Hired full-time while still in school, then finished the degree part-time.",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6be0mte8xp1mx9Dj_UWWwdPyxuGNrhW0MmQ&s",
      },
    ],
  },

  // ── Skills ────────────────────────────────────────────────────────────────

  skills: {
    title: (
      <span>
        What I bring <br className="sm:hidden" /> to the table
      </span>
    ),
    description: "Technical skills and soft skills",
    items: [
      {
        title: "Full Stack Development",
        description: "Proficient in both frontend and backend development",
        icon: <Laptop />,
      },
      {
        title: "DevOps",
        description: "Experience with CI/CD pipelines and containerization",
        icon: <Server />,
      },
      {
        title: "Public Service",
        description:
          "Experience with developing and delivering digital public services",
        icon: <Building2 />,
      },
      {
        title: "Healthcare",
        description: "Experience with healthcare systems",
        icon: <Heart />,
      },
      {
        title: "Stakeholder Management",
        description:
          "Experience with stakeholder management and communication",
        icon: <Users />,
      },
    ],
  },

  capabilities: [
    {
      title: "Architecture",
      description: "Modernization from proposal to delivery: cloud APIs, integrations and migrations, with security, privacy and reliability designed in, including for sensitive data.",
      evidence: ["icbc-modernization"],
    },
    {
      title: "AI engineering",
      description: "I build the harness around AI agents: the rules they follow, the checks on their work, and the points where a person decides. The aim is fewer errors, less manual work, and people doing what wasn’t possible before AI.",
      evidence: ["agentic-development-platform", "agentic-analytics-platform", "application-support-harness"],
    },
    {
      title: "Hands-on delivery",
      description: "I still build, in .NET, TypeScript and Terraform. I was a full-stack and platform developer first.",
      evidence: ["medis-platform", "ams-operational-support"],
    },
    {
      title: "Client first",
      description: "The client’s problem comes before the technology, at ICBC, the Ministry of Health and WorkBC.",
      evidence: ["icbc-modernization", "medis-platform", "workbc-wage-subsidy"],
    },
    {
      title: "People",
      description: "Leading a team, coaching a room full of people, and translating between executives, operations and engineering.",
      evidence: ["code-fests", "icbc-modernization", "workbc-extranet"],
    },
  ],

  // ── Testimonials ──────────────────────────────────────────────────────────

  testimonials: {
    title: "Kind Words",
    subtitle: "This is what the peeps say about me",
    items: [
      {
        name: "Rafael Solorzano",
        image:
          "https://booleanstrings.com/2021/10/06/linkedin-profile-seo-how-to-be-found/",
        title: "Senior Software Engineer",
        quote:
          "Brian is an outstanding professional who always went above and beyond to deliver high-quality work.",
        company: "Government of British Columbia",
      },
    ],
  },

  // ── Tech Stack ────────────────────────────────────────────────────────────

  techStack: {
    title: "Tech Stack",
    items: [
      {
        title: "Next.js",
        src: "https://cdn.svglogos.dev/logos/nextjs-icon.svg",
      },
      {
        title: "React",
        src: "https://cdn.svglogos.dev/logos/react.svg",
      },
      {
        title: "Vue.js",
        src: "https://cdn.svglogos.dev/logos/vue.svg",
      },
      {
        title: "Nest.js",
        src: "https://cdn.svglogos.dev/logos/nestjs.svg",
      },
      {
        title: "Express.js",
        src: "https://cdn.svglogos.dev/logos/express.svg",
      },
      {
        title: "Playwright",
        src: "https://cdn.svglogos.dev/logos/playwright.svg",
      },
      {
        title: "Jest",
        src: "https://cdn.svglogos.dev/logos/jest.svg",
      },
      {
        title: "Tailwind CSS",
        src: "https://cdn.svglogos.dev/logos/tailwindcss-icon.svg",
      },
      {
        title: "Material UI",
        src: "https://cdn.svglogos.dev/logos/material-ui.svg",
      },
      {
        title: "TypeScript",
        src: "https://cdn.svglogos.dev/logos/typescript-icon.svg",
      },
      {
        title: "Node.js",
        src: "https://cdn.svglogos.dev/logos/nodejs-icon.svg",
      },
      {
        title: "PostgreSQL",
        src: "https://cdn.svglogos.dev/logos/postgresql.svg",
      },
      {
        title: "Docker",
        src: "https://cdn.svglogos.dev/logos/docker-icon.svg",
      },
      {
        title: "Kubernetes",
        src: "https://cdn.svglogos.dev/logos/kubernetes.svg",
      },
      {
        title: "AWS",
        src: "https://cdn.svglogos.dev/logos/aws.svg",
      },
      {
        title: "OpenShift",
        src: "https://cdn.svglogos.dev/logos/openshift.svg",
      },
    ],
  },

  stackGroups: [
    {
      title: "AI engineering",
      items: ["Harness engineering", "AI agents", "Human in the loop", "LLMs (Claude, OpenAI)", "RAG", "LLM evals", "Microsoft Foundry"],
    },
    {
      title: "Architecture and analytics",
      items: ["API design", "Security design", "Microsoft Fabric", "Fabric data agents", "Semantic models", "Lakehouse"],
    },
    {
      title: "Cloud and platform",
      items: ["Azure", "AWS", "Terraform", "OpenShift", "Kubernetes", "Docker", "Helm", "Vault"],
    },
    {
      title: "Services and data",
      items: [".NET 10", "ASP.NET Core Web API", "Minimal APIs", "Node.js", "Express.js", "PostgreSQL", "FastAPI", "Laravel"],
    },
    {
      title: "Interface",
      items: ["TypeScript", "React", "Next.js", "Vue.js", "React Native", "Tailwind CSS"],
    },
    {
      title: "Quality and operations",
      items: ["Playwright", "Jest", "GitHub Actions", "Jenkins", "Sysdig"],
    },
  ],
  alsoUse: [".NET", ".NET 10", "ASP.NET Core Web API", "Minimal APIs", "Azure", "LLMs (Claude, OpenAI)", "RAG", "LLM evals", "Microsoft Foundry", "Vault", "Sysdig"],
  // ── Reading ───────────────────────────────────────────────────────────────

  reading: {
    title: "Currently reading",
    subtitle: "A small public bookshelf. Not curated for taste — just whatever is open on my desk right now.",
    items: [
      {
        tag: "Reading" as const,
        title: "Designing Data-Intensive Applications",
        by: "Martin Kleppmann",
        note: "Chapter on distributed systems consensus has been a recurring reference at work.",
      },
      {
        tag: "Recent" as const,
        title: "Patroni operations playbook",
        by: "Working notes",
        note: "Notes from running Patroni for a highly available Postgres cluster.",
      },
      {
        tag: "Bookmarked" as const,
        title: "The Twelve-Factor App",
        by: "Adam Wiggins",
        note: "Still the cleanest baseline I hand to junior devs joining the team.",
      },
      {
        tag: "Listening" as const,
        title: "Software Engineering Daily",
        by: "Podcast",
        note: "Long-form ops & infra interviews on the commute.",
      },
    ],
  },

  // ── Contact ───────────────────────────────────────────────────────────────

  contact: {
    title: "Let's Connect",
    subtitle:
      "I'm always down for meeting new people and exploring new opportunities. Whether you have a project in mind or just want to chat, feel free to reach out!",
    buttonText: "Contact Me",
    buttonLink: "mailto:nguyenphamswork@gmail.com",
  },

  contactRoutes: [
    {
      id: "hiring",
      audience: "You have a project or a role",
      pitch:
        "I’m currently hired at CGI, and my inbox is open. Tell me about the work and the problem behind it.",
      paper: "white",
      actions: [
        {
          label: "Email me about the work",
          email: {
            subject: "Some work for you",
            body: "Hi Brian,\n\nThe work:\nThe problem behind it:\nThe team:\n\n",
          },
        },
        { label: "Résumé (PDF)", href: RESUME_PDF },
      ],
    },
    {
      id: "students",
      audience: "You’re a student or in co-op",
      pitch:
        "I went from a co-op term to a full-time job while still in school. Ask me how.",
      paper: "blue",
      actions: [
        {
          label: "Email me a question",
          email: {
            subject: "Question from a student",
            body: "Hi Brian,\n\nI'm studying:\nMy question: What was on your résumé before your first co-op?\n\n",
          },
        },
        { label: "LinkedIn", href: LINKEDIN },
      ],
      note: "One line is plenty. The email opens with a question you can keep or change: “What was on your résumé before your first co-op?”",
    },
    {
      id: "peers",
      audience: "We’ve worked together, or should",
      pitch:
        "LinkedIn is the easiest place to stay in touch, or to compare notes on modernization, AI engineering and govtech.",
      paper: "green",
      actions: [{ label: "Connect on LinkedIn", href: LINKEDIN }],
    },
  ],
};
