import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { MotionRoot } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { SkillMap } from "@/components/SkillMap";
import { Work } from "@/components/Work";
import { education, profile, siteUrl, skills } from "@/lib/data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this page is about.
const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    sameAs: profile.links.map((l) => l.url),
    jobTitle: profile.role,
    worksFor: { "@type": "Organization", name: "Zinnov" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsAbout: skills.map((s) => s.name),
  },
};

export default function Home() {
  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <SkillMap />
        <Credentials />
        <Contact />
      </main>
    </MotionRoot>
  );
}
