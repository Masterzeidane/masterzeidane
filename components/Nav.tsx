import Link from "next/link";

// A plain top nav. No animation on purpose (the plan cut the dock nav).
export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className="nav-name">
        Zidane<span className="accent">.</span>
      </Link>
      <ul>
        <li><a href="/#projects">Projects</a></li>
        <li><a href="/#about">About</a></li>
        <li><a href="/#cv">CV</a></li>
        <li><a href="/#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
