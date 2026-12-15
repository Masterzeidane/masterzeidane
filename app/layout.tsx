import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from this site,
// so there's no request to Google when someone visits.
const fraunces = Fraunces({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Zeidane Cheikh (Zidane): Software Engineering student",
  description:
    "Zeidane Cheikh, second-year Software Engineering student at Taylor's University who builds full-stack web apps with AI features. Open to internships from September 2027.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
