// All site content lives here. Edit this file to update the site.

export const profile = {
  name: "Robert Burke",
  title: "Front-End Developer & UX/UI Designer",
  tagline: "I turn complicated workflows into interfaces people can actually use.",
  resume: "/resume.pdf", // drop your PDF into /public as resume.pdf
  social: [
    { label: "GitHub", href: "https://github.com/rpburke2", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/robert-burke-/", icon: "linkedin" },
  ],
};

export const about = [
  "Hi there! I’m Robert, and I like figuring things out. I’m a front-end developer and UX/UI designer who enjoys making complicated things easier and watching an idea turn into something real. I’m happiest working where design and engineering meet, from how an interface looks and feels to how each feature works.",
  "My path here wasn’t a straight line. I started as a Genius Bar technician at Apple, spent years managing commercial projects, then moved into product work at Aha! Insights, where I led a UX overhaul of the platform and helped bring AI features into the product. Most recently I worked at Rivian, turning recurring customer issues into evidence engineers could act on.",
  "These days I’m a self-taught developer building on that design foundation with React, TypeScript, and React Native. I learn best by building real things, so the projects below are a good picture of how I work. I’m looking for front-end, web development, UX/UI engineering, and product design roles.",
];

export const skills = [
  "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Python", "SQL",
  "React Native", "Expo", "Vite", "Supabase", "PostgreSQL", "Node.js",
  "Git", "Vercel", "Figma", "Framer", "Accessibility", "Prototyping",
];

export const experience = [
  {
    range: "Nov 2025 — Aug 2026",
    title: "Service Support Advisor III",
    company: "Rivian",
    href: "https://rivian.com",
    description:
      "Investigated complex software and technical issues across 125–200 customer cases each week. Shared case data on recurring problems with Engineering and Field Service to help prioritize fixes, and wrote troubleshooting guides that made hard problems easier for the support team to resolve. Held a 90%+ quality score.",
    tags: ["Jira", "Salesforce", "AWS", "Troubleshooting"],
  },
  {
    range: "2022 — 2024",
    title: "Support Lead & UX Strategist",
    company: "Aha! Insights",
    href: "https://ahaonlineresearch.com/",
    description:
      "Started and led a UX overhaul of the platform after winning support from the CEO and CTO. Ran research with staff and clients, partnered with a freelance UX designer on the redesign, and met weekly with leadership. Also championed AI capabilities, helping shape the concept, design, branding, and testing alongside the CTO.",
    tags: ["UX Strategy", "User Research", "Product Design", "AI", "Figma", "HTML", "CSS"],
  },
  {
    range: "2016 — 2021",
    title: "Project Manager & Business Development",
    company: "Premier Commercial Painting",
    href: "https://www.premiercommercialpainting.com/",
    description:
      "Managed residential and commercial projects from scope to completion, coordinating customers, vendors, crews, schedules, and materials. Contributed to roughly 20% growth in repeat business through steady communication and follow-through.",
    tags: ["Project Management", "Client Communication", "CRM", "WFM", "B2B / B2C"],
  },
  {
    range: "2014 — 2016",
    title: "Specialist, Genius Bar",
    company: "Apple",
    href: "https://apple.com",
    description:
      "Diagnosed hardware and software issues, helped customers get the most from their Apple products, and explained complex technical concepts in plain language.",
    tags: ["Diagnostics", "Customer Support"],
  },
];

// Add a screenshot per project: put it in /public/images/projects and set `image`.
export const projects = [
  {
    title: "Vega",
    href: "https://vega-practice-management.vercel.app/",
    github: "https://github.com/rpburke2/vega-practice-management",
    image: "", // e.g. "/images/projects/vega.png"
    description:
      "Practice management app for independent physical therapy practices. Brings the dashboard, patients, scheduling, referrals, tasks, and reporting into one workspace, with a contextual assistant that simulates AI-style help.",
    tags: ["React", "TypeScript", "Vite", "CSS", "Vercel"],
  },
  {
    title: "MuvFwd",
    href: "https://muvfwd.vercel.app/",
    github: "https://github.com/rpburke2/muvfwd",
    image: "",
    description:
      "Tech job discovery platform that gathers listings from multiple companies and applicant tracking systems into one searchable place. A TypeScript pipeline collects, validates, and de-duplicates listings. No account needed to browse.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Python"],
  },
  {
    title: "Kinetik",
    href: "https://rpburke2.github.io/kinetik-creative-studio/",
    github: "https://github.com/rpburke2/kinetik-creative-studio",
    image: "",
    description:
      "Website concept for a creative technology studio, built in plain HTML and CSS with CSS-driven animation. Scored 100 for accessibility on desktop and mobile in Lighthouse.",
    tags: ["HTML", "CSS", "Accessibility", "GitHub Pages"],
  },
  {
    title: "Rally",
    href: "https://github.com/rpburke2/rally-app",
    github: "https://github.com/rpburke2/rally-app",
    image: "",
    description:
      "Mobile app in active development, built in stages with a focus on structured user workflows and a maintainable front-end.",
    tags: ["React Native", "Expo", "NativeWind", "Zustand", "Supabase"],
  },
];
