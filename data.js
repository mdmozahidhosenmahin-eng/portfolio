/**
 * Portfolio Configuration
 * Edit the values below to personalize your portfolio website.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Mahin",
    fullName: "MD Mahin Hosen",
    brand: "mahin",
    role: "Web Developer",
    availability: "Available for new opportunities",
    location: "Dhaka, Bangladesh (UTC+6)",
    locationChip: "UTC+6 · Remote Friendly",
    email: "mdmozahidhosenmahin@gmail.com",
    headlineLead: "Building fast, thoughtful",
    headlineAccent: "software for the web.",
    subtitle:
      "I’m a web developer with hands-on experience in robotics projects, responsive interfaces, and team-based delivery. I learn quickly, manage demanding schedules, and enjoy turning practical ideas into reliable web experiences.",
    socials: [
      { label: "GitHub", handle: "@mdmozahidhosenmahin-eng", url: "https://github.com/mdmozahidhosenmahin-eng" },
      { label: "LinkedIn", handle: "in/md-mozahid-hosen-mahin", url: "https://www.linkedin.com/in/md-mozahid-hosen-mahin/" },
      { label: "Facebook", handle: "@mahin_codes", url: "https://www.facebook.com/md.mahin.hossen.395098" },
      { label: "Instagram", handle: "@mahin_9275", url: "https://www.instagram.com/mahin_9275/" },
    ]
  },

  about: {
    paragraphs: [
      "I’m a web developer at ROBO SUPERIOR, where I contribute to web solutions that support robotics projects and team operations.",
      "My experience includes collaborating with teammates and national-level robotics groups, adapting to new tools, and delivering work under demanding schedules.",
      "I’m focused on building accessible, responsive interfaces and continuing to grow my skills in modern web development.",
      "I’m open to connecting with developers, recruiters, and professionals in technology and robotics."
    ],
    highlights: [
      { value: "2+", label: "Years of Experience" },
      { value: "Robotics", label: "Team Experience" },
      { value: "Open", label: "To Opportunities" }
    ],
    principles: [
      {
        title: "Performance by default",
        desc: "Lean bundles, semantic markup, and fast server responses."
      },
      {
        title: "Maintainable systems",
        desc: "Strong types, automated tests, and clear boundaries between modules."
      },
      {
        title: "User-first polish",
        desc: "Keyboard accessibility, thoughtful loading states, and zero visual clutter."
      }
    ]
  },

  skills: [
    {
      category:       "Frontend",
      items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML5", "CSS3"]
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Python", "REST & GraphQL", "WebSockets"]
    },
    {
      category: "Data & Cloud",
      items: ["PostgreSQL", "Docker", "GitHub Actions"]
    },
    {
      category: "Quality & Tooling",
      items: ["Vitest / Jest", "Playwright", "Git", "Linux", "CI/CD", "Observability"]
    }
  ],

  projects: [
    {
      id: "portfolio",
      title: "Personal Portfolio Website",
      category: "frontend",
      categoryLabel: "Frontend",
      year: "2026",
      theme: "cyan",
      metricSnippet: "Responsive · Accessible · Vanilla JavaScript",
      summary:
        "A responsive portfolio website that presents my profile, skills, experience, and contact information.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      caseStudy: {
        challenge:
          "Create a fast, accessible portfolio that can be updated without a framework or build step.",
        solution:
          "Built a semantic static site with a centralized content file, responsive layouts, keyboard-friendly interactions, and a printable resume.",
        impact: [
          "Keeps content updates separate from presentation and interaction logic.",
          "Works across desktop and mobile layouts without external runtime dependencies.",
          "Includes project filtering, modal views, clipboard feedback, and resume printing."
        ]
      }
    }
  ],

  experience: [
    {
      role: "Web Developer",
      company: "ROBO SUPERIOR",
      location: "Remote",
      period: "2025 — Present",
      bullets: [
        "Developed and maintained web solutions supporting robotics projects and team operations over nearly 2 years.",
        "Contributed to multiple projects, collaborating with team members and a national robotic team to enhance overall project outcomes.",
        "Managed concurrent tasks and heavy schedules while consistently delivering functional web components on time.",
        "Quickly learned new tools and workflows to meet project requirements and support the team’s goals."
      ],
      tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"]
    },
    
  ],

  education: [

    "RCCIPSC, Rangpur"

    
  ],

  focusAreas: [
    "Full-Stack TypeScript",
    "System Design",
    "Web Performance",
    "Design Systems",
    "API Architecture",
    "Developer Tooling"
  ]
};
