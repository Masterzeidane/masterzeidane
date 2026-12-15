// The home page. This file is a server component: it has no "use client",
// so it renders to plain HTML on the server. Only the small animated pieces
// it imports (Nav, WordReveal, MagneticButton, ProjectCard, Reveal) run in the browser.

import { Nav } from "@/components/Nav";
import { WordReveal } from "@/components/WordReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { ProjectCard } from "@/components/ProjectCard";
import { RevealChip, RevealGroup, RevealItem } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { HeroFade } from "@/components/HeroFade";
import { PressLink } from "@/components/PressLink";
// Animate UI: on hover the label slides out and an identical copy slides in.
import { SlidingText } from "@animate-ui/react/primitives/texts/sliding";
import { about, cvPdfPath, person, projects, skillGroups, stack, timeline } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav spy />
      <main className="wrap">
        {/* 1. Hero: who is this, and are they available? */}
        <header id="top" className="hero">
          <p className="eyebrow">{person.fullName} ({person.shortName})</p>
          <WordReveal text={person.headline} />
          <HeroFade delay={0.35}>
            <p className="availability">{person.availability}</p>
          </HeroFade>
          <HeroFade delay={0.45} className="hero-buttons">
            <MagneticButton href="#projects" variant="primary">
              <SlidingText text="View projects" />
            </MagneticButton>
            <MagneticButton href={cvPdfPath ?? "#cv"} download={cvPdfPath !== null}>
              <SlidingText text="Download CV" />
            </MagneticButton>
          </HeroFade>
        </header>

        {/* 2. Projects: can they ship something real? */}
        <section id="projects" className="section">
          <RevealGroup>
            <RevealItem>
              <h2 className="section-title">Projects</h2>
            </RevealItem>
            <div className="cards">
              {projects.map((project) => (
                <RevealItem key={project.slug}>
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </div>
          </RevealGroup>
        </section>

        {/* 3. About and skills: how do they work, and with what? */}
        <section id="about" className="section">
          <RevealGroup>
            <RevealItem>
              <h2 className="section-title">About</h2>
            </RevealItem>
            <RevealItem className="about">
              {about.map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
            </RevealItem>
            <RevealItem>
              <h3 className="sublabel">What I build with</h3>
              <Marquee items={stack} />
            </RevealItem>
          </RevealGroup>
        </section>

        {/* 4. CV: can I see the details? */}
        <section id="cv" className="section">
          <RevealGroup>
            <RevealItem className="cv-head">
              <h2 className="section-title">CV</h2>
              {cvPdfPath ? (
                <PressLink className="btn btn-primary" href={cvPdfPath} download>
                  Download the PDF
                </PressLink>
              ) : (
                // PLACEHOLDER: shown until cvPdfPath is set in lib/content.ts
                <span className="placeholder">PDF coming soon</span>
              )}
            </RevealItem>

            {/* A real sequence in time, so it's an ordered list. */}
            <ol className="timeline">
              {timeline.map((entry) => (
                <li key={entry.title} className="timeline-entry">
                  <RevealItem>
                    <p className="timeline-when">{entry.when}</p>
                    <h3 className="timeline-title">{entry.title}</h3>
                    <p className="timeline-detail">{entry.detail}</p>
                  </RevealItem>
                </li>
              ))}
            </ol>

            <div className="skill-groups">
              {skillGroups.map((group) => (
                <RevealItem key={group.name} className="skill-group">
                  <h3 className="sublabel">{group.name}</h3>
                  <ul className="tags">
                    {group.items.map((skill) => (
                      <RevealChip key={skill} className="tag">
                        {skill}
                      </RevealChip>
                    ))}
                  </ul>
                </RevealItem>
              ))}
            </div>
          </RevealGroup>
        </section>

        {/* 5. Contact: how do I reach them? */}
        <section id="contact" className="section">
          <RevealGroup>
            <RevealItem>
              <h2 className="section-title">Contact</h2>
              <ul className="contact">
                <li><a href={`mailto:${person.email}`}><SlidingText text={person.email} /></a></li>
                <li><a href={person.linkedin}><SlidingText text="LinkedIn" /></a></li>
                <li><a href={person.github}><SlidingText text="GitHub" /></a></li>
              </ul>
            </RevealItem>
          </RevealGroup>
        </section>
      </main>
      <footer className="footer wrap">
        Building. Learning. Shipping, one real project at a time.
      </footer>
    </>
  );
}
