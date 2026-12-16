"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { skillGroups, skills, type SkillGroup } from "@/lib/data";
import { Reveal, StretchHeading } from "./Motion";

const K = 4;
const colour = (g: SkillGroup) => skillGroups.find((s) => s.id === g)!.colour;

// The map is roughly twice as wide as it is tall, so y counts for half.
function nearest(i: number) {
  const a = skills[i];
  return skills
    .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, (a.y - b.y) / 2) }))
    .filter(({ j }) => j !== i)
    .sort((p, q) => p.d - q.d)
    .slice(0, K)
    .map(({ j }) => j);
}

export function SkillMap() {
  const [query, setQuery] = useState(skills.findIndex((s) => s.name === "FAISS vector search"));
  const hits = nearest(query);
  const q = skills[query];

  return (
    <section id="skills" className="section">
      <StretchHeading>Skills</StretchHeading>
      <p className="lede map-only">
        Pick a skill and the map finds its {K} nearest neighbours, the way vector search does.
      </p>

      <Reveal className="map-wrap">
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {hits.map((j, k) => (
              <motion.line
                key={`${query}-${j}`}
                x1={q.x}
                y1={q.y}
                initial={{ x2: q.x, y2: q.y }}
                animate={{ x2: skills[j].x, y2: skills[j].y }}
                transition={{ duration: 0.4, delay: k * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {skills.map((s, i) => (
            <button
              key={s.name}
              className="skill"
              data-state={i === query ? "query" : hits.includes(i) ? "hit" : "rest"}
              aria-pressed={i === query}
              style={{ left: `${s.x}%`, top: `${s.y}%`, "--c": colour(s.group) } as React.CSSProperties}
              onPointerEnter={(e) => e.pointerType === "mouse" && setQuery(i)}
              onFocus={() => setQuery(i)}
              onClick={() => setQuery(i)}
            >
              <i aria-hidden="true" />
              {s.name}
            </button>
          ))}
        </div>
        <div className="map-foot">
          <p aria-live="polite">
            Nearest to <b>{q.name}</b>: {hits.map((j) => skills[j].name).join(", ")}
          </p>
          <ul className="legend">
            {skillGroups.map((g) => (
              <li key={g.id}>
                <i style={{ background: g.colour }} aria-hidden="true" />
                {g.name}
              </li>
            ))}
          </ul>
          <p className="fine">Positions are placed by hand, not computed from real embeddings.</p>
        </div>
      </Reveal>

      <div className="skill-lists">
        {skillGroups.map((g) => (
          <Reveal key={g.id} className="skill-list">
            <h3>
              <i style={{ background: g.colour }} aria-hidden="true" />
              {g.name}
            </h3>
            <p>
              {skills
                .filter((s) => s.group === g.id)
                .map((s, i, all) => (
                  <span key={s.name}>
                    <span className="keep">
                      {s.name}
                      {i < all.length - 1 && ","}
                    </span>{" "}
                  </span>
                ))}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
