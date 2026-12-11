// All site content lives here. Edit this file to update the site.

export const profile = {
  name: "Robert Burke",
  title: "Front-End Developer & UX/UI Designer",
  tagline: "Curious by nature. Motivated by what could be.",
  resume: "/resume.pdf", // drop your PDF into /public as resume.pdf
  social: [
    { label: "GitHub", href: "https://github.com/rpburke2", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/robert-burke-/", icon: "linkedin" },
  ],
};

export const about = [
  "Hi there! I’m Rob. I love learning and turning ideas into something real. I’m a front-end developer and UX/UI designer who enjoys working where design and engineering meet, making complex workflows easier to understand and use.",
  "My path here wasn’t exactly linear. I started at Apple, moved into commercial project management, then into product work at Aha! Insights, where I led a UX overhaul and helped shape the platform’s AI features. Most recently, at Rivian, I turned recurring customer issues into actionable feedback for engineering.",
  "These days, I'm building on my design background with React, TypeScript, and React Native. I enjoy getting into the details, trying things out and seeing what I can make work. I'm especially interested in opportunities that bring design and development together.",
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
      "Handled 125–200 customer cases each week, investigating complex software and technical issues. Identified recurring problems and shared case data with Engineering and Field Service to help prioritize fixes. Also created troubleshooting guides that made difficult issues easier for the support team to resolve. Maintained a 90%+ quality score.",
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
      "Managed residential and commercial projects from initial scope through completion, coordinating customers, vendors, crews, schedules and materials. Helped grow repeat business by roughly 20% through consistent communication and follow-through.",
    tags: ["Project Management", "Client Communication", "CRM", "WFM", "B2B / B2C"],
  },
  {
    range: "2014 — 2016",
    title: "Specialist, Genius Bar",
    company: "Apple",
    href: "https://apple.com",
    description:
      "Troubleshot hardware and software issues, helped customers get more out of their products, and translated technical concepts into straightforward explanations.",
    tags: ["Diagnostics", "Customer Support"],
  },
];

// Add a screenshot per project: put it in /public/images/projects and set `image`.
export const projects = [
  {
    title: "Vega",
    href: "https://vega-practice-management.vercel.app/",
    github: "https://github.com/rpburke2/vega-practice-management",
    image: "/images/projects/Vega_sc.png",
    description:
      "A practice management app for independent physical therapy practices. Brings patients, scheduling, referrals, tasks, reporting, and day-to-day operations into one workspace, with a contextual assistant that demonstrates AI-style support.",
    tags: ["React", "TypeScript", "Vite", "CSS", "Vercel"],
  },
  {
    title: "MuvFwd",
    href: "https://muvfwd.vercel.app/",
    github: "https://github.com/rpburke2/muvfwd",
    image: "/images/projects/MuvFwd_sc.png",
    description:
      "A tech job discovery platform that brings listings from multiple companies and applicant tracking systems into one searchable place. A TypeScript ingestion pipeline collects, validates, and de-duplicates listings. No account needed to browse.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Python"],
  },
  {
    title: "Kinetik",
    href: "https://rpburke2.github.io/kinetik-creative-studio/",
    github: "https://github.com/rpburke2/kinetik-creative-studio",
    image: "/images/projects/KINETIK_sc.png",
    description:
      "A website concept for a creative technology studio, built with plain HTML and CSS. Features CSS-driven animation and scored 100 for accessibility in Lighthouse on both desktop and mobile.",
    tags: ["HTML", "CSS", "Accessibility", "GitHub Pages"],
  },
  {
    title: "Rally",
    href: "https://github.com/rpburke2/rally-app",
    github: "https://github.com/rpburke2/rally-app",
    image: "",
    description:
      "A mobile app in active development, built incrementally around structured user workflows and a maintainable front end.",
    tags: ["React Native", "Expo", "NativeWind", "Zustand", "Supabase"],
  },
];
