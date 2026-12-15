import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "DeedTracker case study | Zeidane Cheikh",
};

// PLACEHOLDER page. Zidane writes this case study himself (about 300 words).
// Replace each placeholder paragraph with your own words, then delete the
// "placeholder" class.

export default function DeedTrackerCaseStudy() {
  return (
    <>
      <Nav />
      <main className="wrap case-study">
        <Link href="/#projects" className="back">← Back to projects</Link>
        <h1>DeedTracker</h1>
        <p className="availability">
          <a href="https://deedtracker.vercel.app">deedtracker.vercel.app</a>
        </p>

        <h2>The problem</h2>
        <p className="placeholder">PLACEHOLDER: who it's for and what problem it solves, in your words.</p>

        <h2>What I built</h2>
        <p className="placeholder">PLACEHOLDER: what the app does and the key decisions (for example, why a day ends at 04:00).</p>

        <h2>What I learned</h2>
        <p className="placeholder">PLACEHOLDER: what you learned, including what the 4 form responses told you and why you stopped adding features.</p>
      </main>
    </>
  );
}
