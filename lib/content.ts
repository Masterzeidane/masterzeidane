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

// PLACEHOLDER: export your 1-page CV as a PDF, save it in /public as
// "Zeidane-Cheikh-CV.pdf", then change null to "/Zeidane-Cheikh-CV.pdf".
// While this is null, "Download CV" scrolls to the CV section instead.
export const cvPdfPath: string | null = null;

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
    hoverLabel: "Case study →",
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
    hoverLabel: "View code →",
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
