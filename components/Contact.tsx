"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { StretchHeading } from "./Motion";

export function Contact() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const text = { idle: "Copy email", copied: "Copied", failed: "Couldn’t copy" }[state];

  return (
    <section id="contact" className="contact">
      <div className="contact-in">
        <StretchHeading>Contact</StretchHeading>
        <p className="lede">
          I’m looking to grow as an applied data scientist. If you have text, documents or agents that need to work in
          production, write to me.
        </p>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="hero-actions">
          <button className="btn copy" onClick={copy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={state}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                {text}
              </motion.span>
            </AnimatePresence>
          </button>
          {profile.links.map((l) => (
            <a key={l.name} className="btn" href={l.url} target="_blank" rel="me noreferrer">
              {l.name}
            </a>
          ))}
          <a className="btn" href="/resume">
            Open resume
          </a>
          <span className="sr" role="status">
            {state === "idle" ? "" : text}
          </span>
        </div>
        <p className="place">{profile.location}</p>
      </div>
    </section>
  );
}
