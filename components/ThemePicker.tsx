"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { themes } from "@/lib/data";

export function ThemePicker() {
  const [theme, setTheme] = useState<string>("marker");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setTheme(document.documentElement.dataset.theme ?? "marker"), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(id: string, e: MouseEvent<HTMLButtonElement>) {
    if (id === theme) return;
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = id;
      try {
        localStorage.setItem("theme", id);
      } catch {
        // Storage can be blocked; the theme still applies for this visit.
      }
    };
    setTheme(id);

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    // The new theme spreads out in a circle from the swatch that was picked.
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root.style.setProperty("--vx", `${x}px`);
    root.style.setProperty("--vy", `${y}px`);
    root.style.setProperty(
      "--vr",
      `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`,
    );
    document.startViewTransition(apply);
  }

  return (
    <div className="theme" ref={box}>
      <button
        ref={button}
        className="theme-button"
        aria-expanded={open}
        aria-controls="theme-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="theme-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Theme
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="theme-panel"
            className="theme-panel"
            role="group"
            aria-label="Colour theme"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            {themes.map((t) => (
              <button key={t.id} aria-pressed={theme === t.id} onClick={(e) => choose(t.id, e)}>
                <span className="swatch" aria-hidden="true">
                  {t.swatch.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                {t.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
