export const meta = {
  name: "Amaanuddin Ahmed",
  title: "Software Developer",
  location: "Kolkata/Bangalore, India",
  availability: "Available for work",
  email: "ahmedamaanuddin@gmail.com",
  linkedin: "linkedin.com/in/amaanuddin-ahmed",
  github: "github.com/AmaanuddinAhmed",
  bio: [
    "Hi, I'm Amaan — a full-stack developer with a passion for writing clean code and crafting smooth user experiences. I care deeply about performance, accessibility, and the small details that make a product feel polished.",
    "When I'm not coding, you'll find me contributing to open source, reading about system design, or exploring new frameworks just for fun.",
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
    { value: "2+", label: "Years exp." },
    { value: "5+", label: "Projects shipped" },
    { value: "4+", label: "Happy clients" },
  ],
};

export const experience = [
  {
    period: "July 2025 - Sep 2025",
    role: "Full Stack Developer Intern",
    company: "Sunflower Trip ",
    type: "Full-time",
    description:
      "Built a production-ready tours and travel management system using Angular, Node.js, Express, and MySQL. Developed role-based access control (RBAC) with secure authentication and authorization mechanisms, enabling separate workflows for admins and users. Created an interactive admin dashboard for managing bookings, users, and travel packages.",
  },
  {
    period: "Aug 2024 - May 2025",
    role: "Full Stack Developer ",
    company: "Freelance",
    type: "Full-time",
    description:
      " Created a full-featured Point Of Sale (POS) system tailored for an Australian restaurant, enhancing daily operations and customer service. Developed the frontend with Angular, backed by C# and SQL, ensuring smooth performance and reliability across all transactions. Designed UI/UX with Figma and deployed on Azure, providing a seamless, accessible solution for real-world use",
  },
];

export const skills = [
  {
    icon: "</>",
    name: "Frontend",
    desc: "Pixel-perfect UIs with a focus on performance and accessibility.",
    tags: ["React", "Bootstrap", "JavaScript", "Tailwind"],
  },
  {
    icon: "{ }",
    name: "Backend",
    desc: "Scalable APIs and services built with reliability in mind.",
    tags: ["Node.js", "Express", "REST"],
  },
  {
    icon: "▦",
    name: "Database",
    desc: "Relational and NoSQL databases, schema design, and optimisation.",
    tags: ["PostgreSQL", "MongoDB"],
  },
  {
    icon: "⬡",
    name: "DevOps & Cloud",
    desc: "CI/CD pipelines, containerisation, and cloud infrastructure.",
    tags: ["AWS", "GitHub Actions"],
  },
];

// Add a `tags` array to each project — used for filtering
export const projects = [
  {
    title: "E-Swachhta — An Online Waste Management Solution",
    desc: "Built an online waste management platform enabling users to sign up, schedule doorstep scrap pickups, and earn cash for recyclables—supporting eco-friendly waste disposal in areas lacking local dealers. Employed HTML, CSS, JavaScript, Bootstrap, PHP, and MySQL, with full CRUD functionality for managing user data and waste category rates based on size.",
    badge: "Live",
    tags: ["JavaScript", "Bootstrap", "PHP", "MySQL", "Full-Stack"],
    link: "#",
  },
];
