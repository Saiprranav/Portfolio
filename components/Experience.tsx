"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { experience } from "@/lib/data";
import { Reveal, StretchHeading } from "./Motion";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section id="experience" className="section">
      <StretchHeading>Experience</StretchHeading>
      <p className="lede">From trainee to leading the ML and agents team at Zinnov in under a year.</p>
      <ol className="timeline" ref={ref}>
        <motion.div className="timeline-line" style={{ scaleY: line }} aria-hidden="true" />
        {experience.map((job) => (
          <li key={job.company} className="job">
            <div className="job-company">
              <motion.span
                className="job-dot"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                transition={{ type: "spring", stiffness: 380, damping: 18 }}
              />
              <h3>{job.company}</h3>
              <p>{job.place}</p>
            </div>
            <div className="job-roles">
              {job.roles.map((r) => (
                <Reveal key={r.title} className="role">
                  <div className="role-head">
                    <h4>{r.title}</h4>
                    <p>{r.period}</p>
                  </div>
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
