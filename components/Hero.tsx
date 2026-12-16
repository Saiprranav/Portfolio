"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { intro, labels, profile, type Label } from "@/lib/data";

// Give each labelled span its place in the tagging order.
let n = 0;
const spans = intro.map((s) => ({ ...s, order: s.label ? n++ : -1 }));
const total = n;

function Name() {
  const ref = useRef<HTMLHeadingElement>(null);

  // Letters near the pointer stretch upwards. Transform only, so nothing reflows.
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.querySelectorAll<HTMLElement>(".ch").forEach((ch) => {
      const r = ch.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / 190);
      ch.style.transform = `scaleY(${1 + near * near * 0.42})`;
    });
  }
  function reset() {
    ref.current?.querySelectorAll<HTMLElement>(".ch").forEach((ch) => (ch.style.transform = ""));
  }

  let i = 0;
  return (
    <h1 ref={ref} className="name" aria-label={profile.name} onPointerMove={move} onPointerLeave={reset}>
      {profile.name.split(" ").map((word) => (
        <span key={word} className="word" aria-hidden="true">
          {[...word].map((c) => (
            <span key={i} className="rise" style={{ animationDelay: `${i++ * 28}ms` }}>
              <span className="ch">{c}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const [step, setStep] = useState(0);
  const [only, setOnly] = useState<Label | null>(null);

  useEffect(() => {
    if (step >= total) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(total);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 420);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <section className="hero" aria-label="Introduction">
      <Name />
      <div className="hero-grid">
        <p className="intro">
          {spans.map((s, i) =>
            s.label ? (
              <mark
                key={i}
                data-on={s.order < step}
                data-dim={only !== null && only !== s.label}
                style={{ "--c": `var(--l${labels.findIndex((l) => l.id === s.label) + 1})` } as React.CSSProperties}
              >
                {s.text}
              </mark>
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </p>

        <div className="record">
          <div className="record-head">
            <p>Text in, record out. It’s the job my models do, scripted here on my own intro.</p>
            <button onClick={() => setStep(0)} disabled={step < total}>
              Replay
            </button>
          </div>
          <div className="record-rows" onPointerLeave={() => setOnly(null)}>
            {labels.map((l) => (
              <button
                key={l.id}
                className="record-row"
                aria-pressed={only === l.id}
                aria-label={`Show only ${l.name} in the text`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOnly(l.id)}
                onClick={(e) => {
                  // Keyboard clicks report detail 0; mouse users already get this on hover.
                  if (e.detail === 0 || matchMedia("(hover: none)").matches) {
                    setOnly((o) => (o === l.id ? null : l.id));
                  }
                }}
              >
                <span className="record-label" style={{ background: l.colour }}>
                  {l.name}
                </span>
                <span className="record-values">
                  {spans
                    .filter((s) => s.label === l.id)
                    .map((s) => (
                      <span key={s.order} className="record-value" data-on={s.order < step}>
                        {s.value}
                      </span>
                    ))}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-actions">
        <a className="btn solid" href="#work">
          See the work
        </a>
        <a className="btn" href="/resume">
          Open resume
        </a>
      </div>
    </section>
  );
}
