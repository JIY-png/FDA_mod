"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { shortcuts } from "./content";

const FOCUSABLE =
  'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function KeyboardShortcuts({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (open) {
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false);
          returnFocusRef.current?.focus();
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
          return;
        }
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        if (k === "0") {
          e.preventDefault();
          router.push("/");
        } else if (k === "1") {
          e.preventDefault();
          router.push("/#verify");
          setTimeout(() => {
            const box = document.querySelector<HTMLInputElement>('#verify input[role="combobox"]');
            box?.focus();
          }, 100);
        } else if (k === "2") {
          e.preventDefault();
          router.push("/#services");
        } else if (k === "3") {
          e.preventDefault();
          router.push("/#bulletin");
        } else if (k === "a") {
          e.preventDefault();
          router.push("/accessibility");
        }
        return;
      }

      if (inField || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "/") {
        e.preventDefault();
        const searchInput = document.getElementById("hq") as HTMLInputElement | null;
        searchInput?.focus();
      } else if (e.key === "?") {
        e.preventDefault();
        if (!open) {
          returnFocusRef.current = document.activeElement as HTMLElement | null;
          setOpen(true);
        } else {
          setOpen(false);
          returnFocusRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, router, setOpen]);

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  function close() {
    setOpen(false);
    returnFocusRef.current?.focus();
  }

  return (
    <div
      className="a11y-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        id="shortcuts-dialog"
        className="a11y-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
      >
        <div className="a11y-head">
          <h2 id="shortcuts-title">Keyboard shortcuts</h2>
          <button ref={closeRef} type="button" className="chip tool-chip theme-btn" onClick={close}>
            <X size={18} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>
          Use these shortcuts anywhere on the site (outside text fields) to navigate faster without a mouse.
        </p>
        <table>
          <caption className="sr-only">Available keyboard shortcuts</caption>
          <thead>
            <tr>
              <th scope="col">Shortcut</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {shortcuts.map((s) => (
              <tr key={s.keys}>
                <th scope="row">
                  <kbd className="kbd">{s.keys}</kbd>
                </th>
                <td>{s.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
