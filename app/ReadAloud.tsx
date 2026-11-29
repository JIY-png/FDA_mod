"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2 } from "lucide-react";

type ReadAloudProps = {
  /** Optional specific text to read; defaults to <main> content. */
  text?: string;
  label?: string;
  compact?: boolean;
};

export default function ReadAloud({ text, label = "Read aloud", compact = false }: ReadAloudProps) {
  const pathname = usePathname();
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setState("idle");
    }
  }, [pathname]);

  function start() {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (state === "paused") {
      synth.resume();
      setState("speaking");
      setNotice("Resumed reading.");
      return;
    }
    const content = (text ?? document.querySelector("main")?.innerText ?? "").trim();
    if (!content) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(content);
    utter.lang = document.documentElement.lang === "fil" ? "fil-PH" : "en-PH";
    utter.onend = () => {
      setState("idle");
      setNotice("Finished reading.");
    };
    utter.onerror = () => {
      setState("idle");
    };
    synth.speak(utter);
    setState("speaking");
    setNotice("Started reading aloud.");
  }

  function pause() {
    if (!supported) return;
    window.speechSynthesis.pause();
    setState("paused");
    setNotice("Paused reading.");
  }

  function stop() {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setState("idle");
    setNotice("Stopped reading.");
  }

  if (!supported) return null;

  return (
    <span className={`read-aloud${compact ? " compact" : ""}`} role="group" aria-label={label}>
      {state === "speaking" ? (
        <button type="button" className={compact ? "btn secondary theme-btn" : "chip tool-chip theme-btn"} onClick={pause}>
          <Pause size={18} aria-hidden="true" />
          <span>Pause</span>
        </button>
      ) : (
        <button type="button" className={compact ? "btn secondary theme-btn" : "chip tool-chip theme-btn"} onClick={start}>
          {state === "paused" ? <Play size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          <span>{state === "paused" ? "Resume" : label}</span>
        </button>
      )}
      {state !== "idle" && (
        <button type="button" className={compact ? "btn secondary theme-btn" : "chip tool-chip theme-btn"} onClick={stop}>
          <Square size={16} aria-hidden="true" />
          <span>Stop</span>
        </button>
      )}
      <span className="sr-only" role="status" aria-live="polite">{notice}</span>
    </span>
  );
}
