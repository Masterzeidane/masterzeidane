// The home page. This file is a server component: it has no "use client",
// so it renders to plain HTML on the server. Only the small animated pieces
// it imports (WordReveal, MagneticButton, ProjectCard, Reveal) run in the browser.

import { Nav } from "@/components/Nav";
import { WordReveal } from "@/components/WordReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { about, cvPdfPath, person, projects, stack } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="wrap">
        {/* 1. Hero: who is this, and are they available? */}
        <header className="hero">
          <p className="eyebrow">{person.fullName} ({person.shortName})</p>
          <WordReveal text={person.headline} />
          <p className="availability">{person.availability}</p>
          <div className="hero-buttons">
            <MagneticButton href="#projects" variant="primary">
              View projects
            </MagneticButton>
            <MagneticButton href={cvPdfPath ?? "#cv"} download={cvPdfPath !== null}>
              Download CV
            </MagneticButton>
          </div>
        </header>

        {/* 2. Projects: can they ship something real? */}
        <section id="projects" className="section">
          <Reveal>
            <h2 className="label">Projects</h2>
            <div className="cards">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </section>

        {/* 3. About and skills: how do they work, and with what? */}
        <section id="about" className="section">
          <Reveal>
            <h2 className="label">About</h2>
            <div className="about">
              {about.map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
            </div>
            <h3 className="sublabel">Stack</h3>
            <Marquee items={stack} />
          </Reveal>
        </section>

        {/* 4. CV: can I see the details? */}
        <section id="cv" className="section">
          <Reveal>
            <h2 className="label">CV</h2>
            {cvPdfPath ? (
              <a className="btn btn-primary" href={cvPdfPath} download>
                Download my 1-page CV (PDF)
              </a>
            ) : (
              // PLACEHOLDER: shown until cvPdfPath is set in lib/content.ts
              <p className="placeholder">
                PLACEHOLDER: the 1-page CV PDF goes here. Add it to /public and set
                cvPdfPath in lib/content.ts.
              </p>
            )}
          </Reveal>
        </section>

        {/* 5. Contact: how do I reach them? */}
        <section id="contact" className="section">
          <Reveal>
            <h2 className="label">Contact</h2>
            <ul className="contact">
              <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
              <li><a href={person.linkedin}>LinkedIn</a></li>
              <li><a href={person.github}>GitHub</a></li>
            </ul>
          </Reveal>
        </section>
      </main>
      <footer className="footer wrap">
        Building. Learning. Shipping, one real project at a time.
      </footer>
    </>
  );
}
