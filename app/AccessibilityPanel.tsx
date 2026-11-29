"use client";
import { useEffect, useRef, useState } from "react";
import { Accessibility, Keyboard, RotateCcw, X } from "lucide-react";
import ReadAloud from "./ReadAloud";

type Prefs = {
  highContrast: boolean;
  readableSpacing: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
};

const defaultPrefs: Prefs = {
  highContrast: false,
  readableSpacing: false,
  highlightLinks: false,
  reduceMotion: false,
};

const options: { key: keyof Prefs; label: string; desc: string }[] = [
  {
    key: "highContrast",
    label: "High contrast mode",
    desc: "Increases color contrast and border thickness for low-vision readability.",
  },
  {
    key: "readableSpacing",
    label: "Readable text spacing",
    desc: "Uses a clear sans-serif font with wider letter, word, and line spacing (dyslexia-friendly).",
  },
  {
    key: "highlightLinks",
    label: "Highlight links",
    desc: "Underlines and outlines all links so clickable items stand out clearly.",
  },
  {
    key: "reduceMotion",
    label: "Reduce motion",
    desc: "Turns off animations, spinners, and smooth scrolling.",
  },
];

const FOCUSABLE =
  'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function AccessibilityPanel({ onOpenShortcuts }: { onOpenShortcuts?: () => void }) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs);
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("a11y-prefs");
      if (raw) setPrefs({ ...defaultPrefs, ...JSON.parse(raw) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const root = document.documentElement;
    root.dataset.contrast = prefs.highContrast ? "high" : "normal";
    root.dataset.readable = prefs.readableSpacing ? "true" : "false";
    root.dataset.highlightLinks = prefs.highlightLinks ? "true" : "false";
    root.dataset.reduceMotion = prefs.reduceMotion ? "true" : "false";
    localStorage.setItem("a11y-prefs", JSON.stringify(prefs));
  }, [prefs, loaded]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function toggle(key: keyof Prefs, label: string) {
    setPrefs((prev) => {
      const next = !prev[key];
      setStatus(`${label} turned ${next ? "on" : "off"}.`);
      return { ...prev, [key]: next };
    });
  }

  function resetAll() {
    setPrefs(defaultPrefs);
    setStatus("All accessibility options reset to default.");
  }

  function closePanel() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  const activeCount = Object.values(prefs).filter(Boolean).length;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="chip tool-chip theme-btn"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen(true)}
      >
        <Accessibility size={18} aria-hidden="true" />
        <span>Accessibility{activeCount > 0 ? ` (${activeCount})` : ""}</span>
      </button>

      {open && (
        <div
          className="a11y-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePanel();
          }}
        >
          <div
            ref={dialogRef}
            id="a11y-panel"
            className="a11y-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-title"
          >
            <div className="a11y-head">
              <h2 id="a11y-title">Accessibility options</h2>
              <button
                ref={closeRef}
                type="button"
                className="chip tool-chip theme-btn"
                onClick={closePanel}
              >
                <X size={18} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <p className="muted" style={{ marginTop: 0 }}>
              Customize how this website looks and behaves. Your choices are saved on this device.
            </p>

            <div className="a11y-list">
              <div className="a11y-item">
                <div>
                  <strong>Read page aloud</strong>
                  <p className="muted" style={{ margin: ".15rem 0 0", fontSize: ".92rem" }}>
                    Listen to the current page content using your browser&apos;s speech voice.
                  </p>
                </div>
                <ReadAloud label="Listen" />
              </div>

              {options.map((opt) => {
                const on = prefs[opt.key];
                return (
                  <div className="a11y-item" key={opt.key}>
                    <div>
                      <strong>{opt.label}</strong>
                      <p className="muted" style={{ margin: ".15rem 0 0", fontSize: ".92rem" }}>
                        {opt.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="chip tool-chip"
                      aria-pressed={on}
                      onClick={() => toggle(opt.key, opt.label)}
                    >
                      {on ? "On" : "Off"}
                      <span className="sr-only"> — {opt.label}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="a11y-foot">
              {onOpenShortcuts && (
                <button
                  type="button"
                  className="btn secondary theme-btn"
                  onClick={() => {
                    setOpen(false);
                    onOpenShortcuts();
                  }}
                >
                  <Keyboard size={18} aria-hidden="true" />
                  <span>Keyboard shortcuts (?)</span>
                </button>
              )}
              <button type="button" className="btn secondary theme-btn" onClick={resetAll} disabled={activeCount === 0}>
                <RotateCcw size={18} aria-hidden="true" />
                <span>Reset options</span>
              </button>
            </div>

            <div className="sr-only" role="status" aria-live="polite">
              {status}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
