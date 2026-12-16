"use client";

import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cases, moreWork } from "@/lib/data";
import { Reveal, StretchHeading } from "./Motion";

const ease = [0.2, 0.8, 0.2, 1] as const;

function Bars({ title, rows, max }: { title: string; rows: { name: string; value: number; text: string; strong?: boolean }[]; max: number }) {
  return (
    <figure className="bars">
      <figcaption>{title}</figcaption>
      {rows.map((r, i) => (
        <div className="bar-row" key={r.name}>
          <span>{r.name}</span>
          <div className="bar-track">
            <motion.div
              className={r.strong ? "bar strong" : "bar"}
              style={{ width: `${(r.value / max) * 100}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.18, ease }}
            />
          </div>
          <b>{r.text}</b>
        </div>
      ))}
    </figure>
  );
}

function CvVisual() {
  return (
    <>
      <Bars
        title="Wrong record fields on hand-checked CVs"
        max={137}
        rows={[
          { name: "Before", value: 137, text: "137" },
          { name: "After", value: 60, text: "60", strong: true },
        ]}
      />
      <Bars
        title="Seconds per CV on a CPU"
        max={3.16}
        rows={[
          { name: "150M model", value: 3.16, text: "3.16" },
          { name: "380M, int8", value: 2.59, text: "2.59", strong: true },
        ]}
      />
    </>
  );
}

function TitleVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.8 });
  return (
    <>
      <figure className="bars">
        <figcaption>Costly executive / manager errors, cut from 29 to about 15</figcaption>
        <div ref={ref} className="dots" role="img" aria-label="29 dots for 29 errors. 14 of them empty out, leaving about 15.">
          {Array.from({ length: 29 }, (_, i) => (
            <span key={i} className="dot">
              <motion.i
                initial={{ scale: 1 }}
                animate={{ scale: on && i >= 15 ? 0 : 1 }}
                transition={{ duration: 0.45, delay: 0.5 + (29 - i) * 0.05, ease }}
              />
            </span>
          ))}
        </div>
      </figure>
      <Bars
        title="Calibration error (ECE), lower is better"
        max={0.012}
        rows={[
          { name: "Before", value: 0.012, text: "0.012" },
          { name: "After", value: 0.003, text: "0.003", strong: true },
        ]}
      />
    </>
  );
}

// p is punctuation that must stay on the same line as its span.
const deal: { t: string; f?: string; p?: string }[] = [
  { t: "Northfield Bank", f: "Client", p: "," },
  { t: " based in " },
  { t: "Leeds", f: "Location", p: "," },
  { t: " has signed a " },
  { t: "five-year", f: "Term", p: "," },
  { t: " " },
  { t: "$40 million", f: "Value" },
  { t: " agreement with " },
  { t: "Arbor Services", f: "Vendor" },
  { t: " on " },
  { t: "12 March", f: "Signed", p: "." },
];

function DealVisual() {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, amount: 0.6 });
  let i = 0;
  return (
    <figure className="deal" ref={ref} data-on={on}>
      <blockquote>
        {deal.map((d, k) =>
          d.f ? (
            <span className="keep" key={k}>
              <span className="deal-span" style={{ transitionDelay: `${300 + i++ * 260}ms` }}>
                {d.t}
                <small>{d.f}</small>
              </span>
              {d.p}
            </span>
          ) : (
            <span key={k}>{d.t}</span>
          ),
        )}
      </blockquote>
      <figcaption>Invented example text, showing the fields the model extracts.</figcaption>
    </figure>
  );
}

const visuals = { cv: CvVisual, titles: TitleVisual, deals: DealVisual };

function Case({ item, i, progress }: { item: (typeof cases)[number]; i: number; progress: MotionValue<number> }) {
  // Cards underneath shrink slightly as the next one slides over them.
  const scale = useTransform(progress, [i / cases.length, 1], [1, 1 - (cases.length - 1 - i) * 0.035]);
  const Visual = visuals[item.id];
  return (
    <motion.article className={`case case-${item.id}`} style={{ scale, "--i": i } as never}>
      <div className="case-text">
        <header>
          <h3>{item.title}</h3>
          <p>{item.period}</p>
        </header>
        <p className="case-problem">{item.problem}</p>
        <ul>
          {item.approach.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p className="case-stack">{item.stack.join(", ")}</p>
      </div>
      <div className="case-proof">
        <p className="case-figure">
          <strong>{item.headline}</strong>
          <span>{item.headlineNote}</span>
        </p>
        <Visual />
      </div>
    </motion.article>
  );
}

export function Work() {
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });
  return (
    <section id="work" className="section">
      <StretchHeading>Work</StretchHeading>
      <p className="lede">Three models I built at Zinnov, with what changed because of them.</p>
      <div className="stack" ref={stack}>
        {cases.map((c, i) => (
          <Case key={c.id} item={c} i={i} progress={scrollYProgress} />
        ))}
      </div>

      <h3 className="sub">Also at Zinnov</h3>
      <div className="more">
        {moreWork.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.07} className="more-row">
            <strong>{m.figure}</strong>
            <h4>{m.title}</h4>
            <p>{m.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
