"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ThemePicker } from "./ThemePicker";

const links = [
  { id: "work", name: "Work" },
  { id: "experience", name: "Experience" },
  { id: "skills", name: "Skills" },
  { id: "credentials", name: "Credentials" },
  { id: "contact", name: "Contact" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav-row">
        <a className="nav-name" href="#main">
          Saiprranav Segar
        </a>
        <nav className="nav-links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {active === l.id && (
                <motion.span
                  layoutId="nav-mark"
                  className="nav-mark"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span>{l.name}</span>
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <ThemePicker />
          <button
            ref={toggle}
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} />
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Sections"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
                {l.name}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
