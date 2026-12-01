export const meta = {
  name: "Amaanuddin Ahmed",
  title: "Software Developer",
  location: "Bengaluru, India",
  availability: "Available for work",
  email: "ahmedamaanuddin@gmail.com",
  linkedin: "linkedin.com/in/amaanuddin-ahmed",
  github: "github.com/AmaanuddinAhmed",
  bio: [
    "Hi, I'm Amaan — an MCA student at PES University and a full-stack developer. I've built a tours and travel management system that went live for real customer bookings during my internship at Sunflower Trip, and delivered a Point of Sale system for a freelance restaurant client.",
    "I work across the MERN stack, Angular, Next.js and FastAPI, and deploy on AWS, Azure, Vercel and Render. I'm focused on backend systems, DevOps practices and scalable web applications.",
  ],
  techChips: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "JavaScript",
    "PostgreSQL",
    "Java",
    "Python",
    "AWS",
  ],
  stats: [
    { value: "2", label: "Professional roles" },
    { value: "5", label: "Projects built" },
    { value: "8.48", label: "MCA CGPA" },
  ],
};

export const experience = [
  {
    period: "Jul 2025 - Sep 2025",
    role: "Full Stack Developer Intern",
    company: "Sunflower Trip",
    type: "Internship",
    description:
      "Built a production-ready tours and travel management system using Angular, Node.js, Express, and MySQL, taken live for real customer bookings. Implemented role-based access control (RBAC) with secure authentication, separating admin and end-user workflows. Designed an admin dashboard for managing bookings, users, and travel packages.",
  },
  {
    period: "Aug 2024 - May 2025",
    role: "Full Stack Developer",
    company: "Freelance (Client: Australian Restaurant)",
    type: "Freelance",
    description:
      "Delivered a full-featured Point of Sale (POS) system for a restaurant client, replacing manual order tracking with a live digital workflow. Built the frontend in Angular with a C# and MS SQL Server backend, designed the UI/UX in Figma, and deployed the system on Azure for use in a live business setting.",
  },
];

export const skills = [
  {
    icon: "</>",
    name: "Frontend",
    desc: "Web interfaces built with React, Next.js and Angular.",
    tags: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Bootstrap",
    ],
  },
  {
    icon: "{ }",
    name: "Backend",
    desc: "REST APIs and services in Node.js, Python and C#.",
    tags: ["Node.js", "Express", "FastAPI", "Java", "Python"],
  },
  {
    icon: "▦",
    name: "Database",
    desc: "Relational and NoSQL databases.",
    tags: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    icon: "⬡",
    name: "DevOps & Cloud",
    desc: "Cloud deployment, containers and CI/CD.",
    tags: ["AWS", "Azure", "Vercel", "Render", "Docker", "Kubernetes", "CI/CD"],
  },
];

// Each project has `tags` (used for filtering). `link` (live site) and `repo` (GitHub) are optional —
// the card only shows a button when the URL is set.
export const projects = [
  {
    title: "Contexa — Context-Aware People Matching System",
    desc: "My MCA capstone: a full-stack platform that recommends collaborators from profile and live context (needs, activity, availability), with Google OAuth and JWT auth, connection requests, messaging, an opt-in map, and an admin dashboard. Two-stage ranking: candidate generation in Next.js, then a stateless FastAPI scoring service comparing a profile-only baseline against a context-aware mode, with sentence-embedding (all-MiniLM-L6-v2) matching and plain-language reasons for each recommendation. Includes an evaluation framework (blind user ratings, precision, NDCG, bootstrap confidence intervals) and parity tests showing the Python scorer reproduces the original TypeScript results. Deployed on Vercel, Render, and MongoDB Atlas.",
    badge: "Capstone",
    tags: ["Next.js", "FastAPI", "MongoDB", "Full-Stack"],
    link: "https://contexa-one.vercel.app/",
    repo: "https://github.com/AmaanuddinAhmed/Contexa",
  },
  {
    title: "DriftGuard — Security Control Drift Detection",
    desc: "Built in a 2-day Société Générale (Neo Hire) hackathon at PES University with teammate Arpita Ojha. A monitoring dashboard that streams the 1,000 provided configuration-change events into MongoDB and scores each one 0–100 with a rule-based risk engine (control criticality, approval status, change reason), ignoring the dataset's own severity labels. Each alert shows a plain-English explanation, compliance framework mapping, and a remediation action, and operators can inject new events and see them scored. React + Bootstrap frontend, Node.js/Express + MongoDB backend.",
    badge: "Hackathon",
    tags: ["React", "Node.js", "MongoDB", "Full-Stack"],
    link: "https://drift-guard-bay.vercel.app/",
    repo: "https://github.com/AmaanuddinAhmed/DriftGuard",
  },
  {
    title: "Zenvest — Stock Trading Platform Clone",
    desc: "A full-stack trading platform split into three services (marketing site, trading dashboard, Express API) with JWT authentication in httpOnly cookies and per-user data scoping across holdings, positions, and orders. Market data from the Twelve Data API is fetched through a server-side proxy with in-memory caching, keeping the API key off the client and avoiding redundant calls on a rate-limited free tier. Joi validation on auth and order endpoints; deployed on Vercel, Render, and MongoDB Atlas as three independent services.",
    badge: "Deployed",
    tags: ["React", "Node.js", "MongoDB", "Full-Stack"],
    link: "https://zenvest-frontend.vercel.app/",
    repo: "https://github.com/AmaanuddinAhmed/Zenvest",
  },
  {
    title: "StaySphere — Airbnb-Style Property Listing Platform",
    desc: "A full-stack property rental platform with listing CRUD, Cloudinary-backed image uploads, and a review/rating system with cascading delete cleanup. Passport.js session-based authentication with flash messages and ownership-based authorization, so only listing owners and review authors can edit or delete their content. Server-side validation with Joi and centralized error handling through custom Express middleware.",
    badge: "Project",
    tags: ["Node.js", "MongoDB", "Full-Stack"],
    link: "https://staysphere-mm3n.onrender.com/",
    repo: "https://github.com/AmaanuddinAhmed/StaySphere",
  },
  {
    title: "E-Swachhta — An Online Waste Management Solution",
    desc: "Built an online waste management platform enabling users to sign up, schedule doorstep scrap pickups, and earn cash for recyclables—supporting eco-friendly waste disposal in areas lacking local dealers. Employed HTML, CSS, JavaScript, Bootstrap, PHP, and MySQL, with full CRUD functionality for managing user data and waste category rates based on size.",
    badge: "Academic",
    tags: ["JavaScript", "Bootstrap", "PHP", "MySQL", "Full-Stack"],
  },
];
