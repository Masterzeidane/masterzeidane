// Every word and link on the site lives in this one file, so you can change
// the text without touching any component.
//
// Anything marked PLACEHOLDER is missing on purpose. Fill it in yourself
// before the site goes live.

export const person = {
  fullName: "Zeidane Cheikh",
  shortName: "Zidane",
  headline: "Software engineering student building AI-powered web apps",
  availability: "Open to internships from September 2027, in Malaysia or remote",
  email: "cheikhndb575@gmail.com",
  linkedin: "https://www.linkedin.com/in/zidane-s-607a1a366",
  github: "https://github.com/Masterzeidane",
};

// The 1-page CV PDF lives in /public. Files in /public are served from the
// site's root, so public/Zeidane-Cheikh-CV.pdf is at /Zeidane-Cheikh-CV.pdf.
// Set this to null to hide the download and make "Download CV" scroll to the
// CV section instead.
export const cvPdfPath: string | null = "/Zeidane-Cheikh-CV.pdf";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string | null; // null = repo is private, so no link is shown
  caseStudyUrl: string | null; // null = no case study page yet
  hoverLabel: string;
  imageAlt: string;
  imageSrc: string | null; // PLACEHOLDER while null: a plain panel is shown
};

export const projects: Project[] = [
  {
    slug: "deedtracker",
    name: "DeedTracker",
    summary:
      "Tick your daily deeds and the five prayers. Every day with a ticked deed grows a tree, from day 1 to day 365.",
    stack: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    liveUrl: "https://deedtracker.vercel.app",
    githubUrl: null, // the repo is private; make it public first if you want a link
    caseStudyUrl: "/projects/deedtracker",
    hoverLabel: "Read the case study",
    imageAlt: "DeedTracker screenshot",
    imageSrc: null, // PLACEHOLDER: add public/projects/deedtracker.png
  },
  {
    slug: "portfolio",
    name: "This portfolio",
    summary:
      "The site you are on. Next.js and Motion, with five small animations that switch off when your device asks for less motion.",
    stack: ["Next.js", "TypeScript", "Motion", "Vercel"],
    liveUrl: "https://masterzeidane.vercel.app",
    githubUrl: "https://github.com/Masterzeidane/masterzeidane",
    caseStudyUrl: null,
    hoverLabel: "View the code",
    imageAlt: "Portfolio screenshot",
    imageSrc: null, // PLACEHOLDER: add public/projects/portfolio.png
  },
];

export const about = [
  "I'm a second-year BSc (Hons) Software Engineering student at Taylor's University in Malaysia (2025 to 2028), originally from Mauritania.",
  "I build and deploy full-stack web apps with Next.js and Supabase, and add AI features that are checked against real data.",
  "I build with AI assistance, and I can explain the code I ship.",
];

export const stack = ["Next.js", "React", "TypeScript", "Supabase", "Vercel", "GitHub"];

// The CV section. Every line below is copied from the CV (Mercor layout,
// 13 Dec 2026). Change the CV first, then this, so the two always match.

export type TimelineEntry = {
  when: string;
  title: string;
  detail: string;
};

export const timeline: TimelineEntry[] = [
  {
    when: "Dec 2026",
    title: "Restaurant website demos",
    detail:
      "Built and deployed 3 demo websites for local restaurants and pitched them to 25+ businesses near Bandar Sunway.",
  },
  {
    when: "Nov 2026 to now",
    title: "DeedTracker",
    detail:
      "Deed and prayer tracker with magic-link sign-in, invite-only sign-up, a Supabase Postgres database with versioned migrations, and 730+ automated tests.",
  },
  {
    when: "2026",
    title: "Quiz app",
    detail: "University group project in Java Swing. I led the team.",
  },
  {
    when: "Apr 2025 to Feb 2028",
    title: "BSc (Hons) Software Engineering, Taylor's University",
    detail:
      "Led a 5-person security and safety evaluation of a food delivery API, and a 4-person software process assessment.",
  },
];

export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: "Full-stack web",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Supabase", "Zod", "Vercel"],
  },
  {
    name: "AI applications",
    items: ["Claude API", "Structured AI output with validation", "Writing and testing prompts", "Checking AI claims against data"],
  },
  {
    name: "Software engineering",
    items: ["Vitest", "Git and GitHub", "Specs and decision records", "Security evaluation", "SDLC"],
  },
  {
    name: "Languages",
    items: ["Java", "SQL", "HTML", "CSS", "Arabic (native)", "English (intermediate)", "French (beginner)"],
  },
];
