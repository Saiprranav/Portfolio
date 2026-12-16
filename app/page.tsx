import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { MotionRoot } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { SkillMap } from "@/components/SkillMap";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <MotionRoot>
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
