export type SkillFilterCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Testing"
  | "Tools";

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
}

export interface SkillGroup {
  id: string;
  title: string;
  filterCategory: Exclude<SkillFilterCategory, "All">;
  icon:
    | "code"
    | "layout"
    | "server"
    | "database"
    | "shield"
    | "terminal"
    | "wrench"
    | "sparkles";
  description: string;
  items: SkillItem[];
}

export interface StatCounter {
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
  hint: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export interface ProblemSolvingTopic {
  name: string;
  solved: number;
  focus: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  score: string;
  institution: string;
  affiliation?: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialUrl: string;
  description: string;
}

export interface PortfolioData {
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    keywords: string[];
  };
  identity: {
    name: string;
    initials: string;
    headline: string;
    roles: string[];
    location: string;
    email: string;
    phone: string;
    availability: string;
    resumeUrl: string;
    profileImage: string;
    summary: string;
    aboutParagraphs: string[];
    socials: {
      github: string;
      linkedin: string;
      leetcode: string;
    };
  };
  navigation: { label: string; href: string; id: string }[];
  stats: StatCounter[];
  skillFilters: SkillFilterCategory[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  problemSolving: {
    totalSolved: number;
    suffix: string;
    platform: string;
    profileUrl: string;
    tagline: string;
    description: string;
    topics: ProblemSolvingTopic[];
    highlights: string[];
  };
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: {
    heading: string;
    subheading: string;
    /**
     * Choose "netlify" for Netlify Forms (works out-of-the-box with static export + public/__forms.html)
     * or "formspree" and set your Formspree endpoint URL below.
     */
    formProvider: "netlify" | "formspree";
    formspreeEndpoint: string;
  };
}

export const portfolioData: PortfolioData = {
  seo: {
    title: "Mathesh M | Full-Stack Developer & Software Engineer",
    description:
      "Portfolio of Mathesh M — 2026 B.Tech IT graduate, Full-Stack MERN Developer, QA & Automation Tester (Selenium WebDriver), and Java & DSA problem solver (150+ problems).",
    siteUrl: "https://mathesh-portfolio.netlify.app",
    keywords: [
      "Mathesh M",
      "Full-Stack Developer",
      "MERN Stack Developer",
      "Software Engineer",
      "QA Automation Tester",
      "Selenium WebDriver",
      "Java DSA",
      "Next.js Portfolio",
      "Chennai Developer",
    ],
  },
  identity: {
    name: "Mathesh M",
    initials: "MM",
    headline: "Full-Stack Developer & Software Engineer",
    roles: [
      "Full-Stack Developer (MERN)",
      "Software Engineer",
      "QA & Automation Tester",
      "Java & DSA Problem Solver",
    ],
    location: "Chennai, Tamil Nadu, India",
    email: "matheshm2909@gmail.com",
    phone: "+91 7305294524",
    availability: "Open to Full-Stack & Software Engineering Roles",
    resumeUrl: "/Mathesh_software_developer.pdf",
    profileImage: "/profile.png",
    summary:
      "2026 B.Tech IT graduate with a strong foundation in Java, OOP and DSA. Builds complete MERN applications, from secure REST APIs with JWT authentication to responsive React interfaces. Hands-on software testing experience with Selenium WebDriver. Solved 150+ DSA problems with a focus on code quality, edge cases and reliable software.",
    aboutParagraphs: [
      "I am a 2026 B.Tech Information Technology graduate from Sri Shakthi Institute of Engineering and Technology (Anna University) with an 8.2 CGPA and a strong engineering foundation in Java, OOP, and Data Structures & Algorithms.",
      "Across full-stack MERN development, I design modular Express/Node.js REST APIs secured with JWT authentication and Role-Based Access Control (RBAC), backed by indexed MongoDB schemas and responsive React & Next.js interfaces.",
      "Alongside development, I bring practical QA & automation testing experience using Selenium WebDriver — combining builder instincts with a tester's eye for edge cases, regression safety, and reliable delivery.",
    ],
    socials: {
      github: "https://github.com/Mathesh-299",
      linkedin: "https://linkedin.com/in/matheshm29",
      leetcode: "https://leetcode.com/u/matheshm29",
    },
  },
  navigation: [
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "DSA", href: "#problem-solving", id: "problem-solving" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  stats: [
    {
      label: "DSA Problems Solved",
      value: 150,
      suffix: "+",
      hint: "Arrays, Strings & Two-Pointer",
    },
    {
      label: "REST APIs Built",
      value: 15,
      suffix: "+",
      hint: "JWT Auth & Modular Express",
    },
    {
      label: "MERN Projects",
      value: 2,
      suffix: "+",
      hint: "Production Full-Stack Apps",
    },
    {
      label: "B.Tech IT CGPA",
      value: 8.2,
      suffix: "",
      decimals: 1,
      hint: "Sri Shakthi Institute of Engineering and Technology (2022–2026)",
    },
  ],
  skillFilters: ["All", "Frontend", "Backend", "Testing", "Tools"],
  skillGroups: [
    {
      id: "languages",
      title: "Languages",
      filterCategory: "Backend",
      icon: "code",
      description:
        "Core programming languages for OOP, DSA, and full-stack apps.",
      items: [
        { name: "Java", level: 90 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "TypeScript", level: 82 },
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      filterCategory: "Frontend",
      icon: "layout",
      description:
        "Responsive, component-driven interfaces with modern styling.",
      items: [
        { name: "React.js", level: 88 },
        { name: "Next.js", level: 84 },
        { name: "Tailwind CSS", level: 90 },
        { name: "HTML5", level: 94 },
        { name: "CSS3", level: 90 },
        { name: "Bootstrap", level: 82 },
      ],
    },
    {
      id: "backend",
      title: "Backend",
      filterCategory: "Backend",
      icon: "server",
      description:
        "Scalable server architectures, authentication, and access control.",
      items: [
        { name: "Node.js", level: 86 },
        { name: "Express.js", level: 88 },
        { name: "REST API Design", level: 90 },
        { name: "JWT Auth", level: 86 },
        { name: "RBAC", level: 84 },
      ],
    },
    {
      id: "databases",
      title: "Databases",
      filterCategory: "Backend",
      icon: "database",
      description: "Schema design, indexing, and relational + NoSQL querying.",
      items: [
        { name: "MongoDB", level: 86 },
        { name: "MySQL", level: 82 },
        { name: "SQL", level: 84 },
      ],
    },
    {
      id: "testing",
      title: "Testing",
      filterCategory: "Testing",
      icon: "shield",
      description:
        "Manual & automated QA workflows ensuring defect-free releases.",
      items: [
        { name: "Selenium WebDriver", level: 84 },
        { name: "Functional Testing", level: 88 },
        { name: "Regression Testing", level: 86 },
        { name: "API Testing", level: 88 },
      ],
    },
    {
      id: "systems",
      title: "Systems & Networking",
      filterCategory: "Tools",
      icon: "terminal",
      description:
        "Linux environments, shell scripting, and core web protocols.",
      items: [
        { name: "Linux", level: 82 },
        { name: "Bash", level: 78 },
        { name: "HTTP/HTTPS", level: 88 },
        { name: "TCP/IP", level: 80 },
        { name: "DNS & DHCP", level: 78 },
        { name: "SSH", level: 82 },
      ],
    },
    {
      id: "tools",
      title: "Developer Tools",
      filterCategory: "Tools",
      icon: "wrench",
      description:
        "Version control, API debugging, and cloud deployment platforms.",
      items: [
        { name: "Git & GitHub", level: 90 },
        { name: "Postman", level: 90 },
        { name: "Chrome DevTools", level: 88 },
        { name: "npm", level: 88 },
        { name: "Vercel", level: 86 },
        { name: "Render", level: 84 },
      ],
    },
    {
      id: "ai-tools",
      title: "AI Engineering Tools",
      filterCategory: "Tools",
      icon: "sparkles",
      description: "Modern AI-assisted coding and rapid debugging workflows.",
      items: [
        { name: "Cursor", level: 88 },
        { name: "GitHub Copilot", level: 86 },
        { name: "Claude Code", level: 85 },
      ],
    },
  ],
  experience: [
    {
      id: "freedom-software",
      role: "Graduate Engineer Trainee, Software Testing",
      company: "Freedom Software Solutions Pvt. Ltd.",
      location: "Chennai",
      period: "08/2026 – Present",
      type: "Full-Time",
      highlights: [
        "Performed thorough manual testing across application workflows to validate core functionality and identify UI/logic defects.",
        "Built and maintained browser automation scripts using Selenium WebDriver to accelerate regression verification.",
        "Executed structured test cases and reported defects with clear reproduction steps, expected vs. actual behavior, and environment logs.",
      ],
      tags: [
        "Selenium WebDriver",
        "Manual Testing",
        "Regression Testing",
        "Defect Reporting",
        "Test Cases",
      ],
    },
  ],
  projects: [
    {
      id: "turf-hub",
      title: "Turf Hub",
      subtitle: "Online Turf Booking System (MERN)",
      category: "Full-Stack MERN",
      image: "/projects/turf-hub.svg",
      summary:
        "End-to-end turf discovery and slot booking platform engineered with 15+ modular REST APIs, JWT authentication middleware, and role-based access control.",
      highlights: [
        "Architected 15+ REST APIs with modular Express controllers and routes for users, turf owners, and admins.",
        "Implemented stateless JWT authentication middleware and strict Role-Based Access Control (RBAC).",
        "Added MongoDB indexing for fast venue and slot lookups alongside async/await with centralized error handling.",
        "Built responsive booking and slot-management UI in React with clear validation states.",
      ],
      tech: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JWT Auth",
        "RBAC",
        "REST API",
      ],
      githubUrl: "https://github.com/Mathesh-299/Turf_Hub",
      liveUrl: "https://turf-hub-orcin.vercel.app/",
      featured: true,
    },
    {
      id: "smart-contact-book",
      title: "Smart Contact Book",
      subtitle: "Full-Stack Contact Manager (MERN)",
      category: "Full-Stack MERN",
      image: "/projects/smart-contact-book.svg",
      summary:
        "Responsive contact management application featuring full CRUD REST APIs, instant search and category filtering, schema validation, and standardized JSON responses.",
      highlights: [
        "Built clean CRUD REST APIs in Express.js and MongoDB with standardized JSON response envelopes.",
        "Implemented real-time search and multi-criteria filtering for quick contact retrieval.",
        "Designed reusable React components with client- and server-side input validation.",
      ],
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "Validation",
      ],
      githubUrl: "https://github.com/Mathesh-299/Smart_Contact_Book",
      liveUrl: "https://smart-contact-book-vcci.vercel.app/",
      featured: true,
    },
    {
      id: "portfolio-mern",
      title: "Developer Portfolio",
      subtitle: "Personal Portfolio & API Integration (MERN)",
      category: "Full-Stack Web",
      image: "/projects/portfolio.svg",
      summary:
        "Responsive developer portfolio integrating REST APIs for dynamic contact handling, styled for mobile-first performance and deployed across Vercel and Render.",
      highlights: [
        "Integrated backend REST API endpoints for contact submissions and dynamic content delivery.",
        "Crafted a responsive, accessible UI across desktop, tablet, and mobile viewports.",
        "Configured production deployments separating frontend hosting on Vercel and API services on Render.",
      ],
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "REST API",
        "Vercel",
        "Render",
      ],
      githubUrl: "https://github.com/Mathesh-299/Mathesh_M",
      liveUrl: "https://matheshmurugan.netlify.app/",
    },
  ],
  problemSolving: {
    totalSolved: 150,
    suffix: "+",
    platform: "LeetCode",
    profileUrl: "https://leetcode.com/u/matheshm29",
    tagline: "Writing clean, edge-case-resilient Java solutions",
    description:
      "Consistent daily practice in Data Structures & Algorithms with Java, prioritizing optimal time/space complexity, boundary conditions, and readable code.",
    topics: [
      {
        name: "Arrays & Hashing",
        solved: 65,
        focus: "Prefix sums, frequency maps, in-place transformations",
      },
      {
        name: "Strings",
        solved: 45,
        focus: "Pattern matching, sliding window, palindrome checks",
      },
      {
        name: "Two-Pointer & Sliding Window",
        solved: 40,
        focus: "Sorted array pairs, partitioning, O(n) window optimization",
      },
    ],
    highlights: [
      "Primary language: Java with clean OOP & Collections Framework usage",
      "Strong emphasis on edge-case analysis (nulls, duplicates, overflow, bounds)",
      "Complexity-first mindset transferred directly into API design and QA testing",
    ],
  },
  education: [
    {
      id: "btech-it",
      degree: "B.Tech in Information Technology",
      score: "CGPA: 8.2 / 10",
      institution: "Sri Shakthi Institute of Engineering and Technology",
      affiliation: "Anna University",
      location: "Coimbatore, Tamil Nadu",
      period: "2022 – 2026",
      highlights: [
        "Core coursework in Data Structures, Object-Oriented Programming (Java), DBMS, Computer Networks, and Software Engineering.",
        "Built full-stack MERN projects alongside regular algorithmic problem solving.",
      ],
    },
    {
      id: "hsc",
      degree: "Higher Secondary Certificate (12th)",
      score: "Percentage: 82.5%",
      institution: "Nadar Saraswathi Higher Secondary School",
      location: "Theni, Tamil Nadu",
      period: "2022",
      highlights: [],
    },
  ],
  certifications: [
    {
      id: "unstop-react-express",
      title: "React & Express & GitHub",
      issuer: "Unstop",
      date: "Verified Certification",
      skills: ["React.js", "Express.js", "Git & GitHub", "Full-Stack Workflow"],
      credentialUrl: "https://unstop.com",
      description:
        "Hands-on certification covering component-based React frontend engineering, Express.js backend API development, and collaborative Git/GitHub workflows.",
    },
  ],
  contact: {
    heading: "Let's Build Reliable Software Together",
    subheading:
      "Have an opportunity, project idea, or QA/Full-Stack role in mind? Drop a message or copy my contact details directly.",
    formProvider: "netlify",
    formspreeEndpoint: "https://formspree.io/f/your-form-id",
  },
};
