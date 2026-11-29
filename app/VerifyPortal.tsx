"use client";
import { useId, useMemo, useRef, useState } from "react";
import { products, type Product } from "./data";
import { useStored } from "./useStored";
import ReadAloud from "./ReadAloud";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "results"; items: Product[] }
  | { kind: "empty"; query: string }
  | { kind: "invalid"; message: string };

const badge = { Valid: "ok", Expired: "bad", Suspended: "warn" } as const;

export default function VerifyPortal() {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [recent, setRecent] = useStored<string[]>("recent-verify-searches", []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products.filter((p) => p.name.toLowerCase().includes(q) || p.regNo.toLowerCase().includes(q)).slice(0, 5);
  }, [query]);

  function resetSearch() {
    setQuery("");
    setType("");
    setOpen(false);
    setActive(-1);
    setState({ kind: "idle" });
    inputRef.current?.focus();
  }

  function search(q = query) {
    const term = q.trim();
    if (term.length < 2) {
      setState({ kind: "invalid", message: "Please enter at least 2 characters of the product name or registration number." });
      return;
    }
    setOpen(false);
    setState({ kind: "loading" });
    setRecent((prev) => [term, ...prev.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 5));
    setTimeout(() => {
      const items = products.filter(
        (p) => (!type || p.type === type) && (p.name.toLowerCase().includes(term.toLowerCase()) || p.regNo.toLowerCase() === term.toLowerCase())
      );
      setState(items.length ? { kind: "results", items } : { kind: "empty", query: term });
    }, 700);
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, suggestions.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter" && open && active >= 0) {
      e.preventDefault();
      const s = suggestions[active];
      setQuery(s.name); setOpen(false); setActive(-1); search(s.name);
    }
  }

  return (
    <form
      className="verify"
      role="search"
      aria-labelledby={`${id}-h`}
      onSubmit={(e) => { e.preventDefault(); search(); }}
      noValidate
    >
      <h2 id={`${id}-h`}>Verify a health product</h2>
      <p className="hint">Check if a drug, food, cosmetic or medical device is registered with the FDA.</p>
      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-q`}>Product name or registration number</label>
          <input
            ref={inputRef}
            id={`${id}-q`}
            type="text"
            value={query}
            placeholder="e.g. Paracetamol or DR-XY12345"
            autoComplete="off"
            role="combobox"
            aria-expanded={open && suggestions.length > 0}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${id}-o${active}` : undefined}
            aria-describedby={state.kind === "invalid" ? `${id}-err` : undefined}
            aria-invalid={state.kind === "invalid"}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); }}
            onKeyDown={onKey}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
          />
          {open && suggestions.length > 0 && (
            <ul className="suggest" id={`${id}-list`} role="listbox" aria-label="Suggestions">
              {suggestions.map((s, i) => (
                <li
                  key={s.regNo}
                  id={`${id}-o${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={() => { setQuery(s.name); search(s.name); }}
                >
                  {s.name} <small>({s.regNo})</small>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="field" style={{ flex: "0 1 200px" }}>
          <label htmlFor={`${id}-t`}>Product type</label>
          <select id={`${id}-t`} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All types</option>
            <option>Drug</option><option>Food</option><option>Cosmetic</option><option>Medical Device</option>
          </select>
        </div>
        <button className="btn" type="submit" disabled={state.kind === "loading"}>Verify product</button>
      </div>

      {recent.length > 0 && (
        <div className="recent" aria-label="Recent searches">
          <span className="recent-label">Recent searches:</span>
          <div className="recent-list">
            {recent.map((term) => (
              <button
                key={term}
                type="button"
                className="chip recent-chip"
                onClick={() => { setQuery(term); search(term); }}
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              className="link-btn"
              onClick={() => setRecent([])}
            >
              Clear recent
            </button>
          </div>
        </div>
      )}

      <div className="status" role="status" aria-live="polite">
        {state.kind === "loading" && <span><span className="spinner" aria-hidden="true" />Searching FDA records…</span>}
        {state.kind === "results" && <strong>{state.items.length} record(s) found.</strong>}
        {state.kind === "invalid" && <span id={`${id}-err`} style={{ color: "var(--red)", fontWeight: 700 }}>{state.message}</span>}
      </div>

      {state.kind === "results" && (
        <>
          {state.items.map((p) => (
            <article className="result" key={p.regNo}>
              <h3 style={{ margin: 0 }}>{p.name} <span className={`badge ${badge[p.status]}`}>{p.status}</span></h3>
              <dl>
                <dt>Registration no.</dt><dd>{p.regNo}</dd>
                <dt>Type</dt><dd>{p.type}</dd>
                <dt>Company</dt><dd>{p.company}</dd>
                <dt>Valid until</dt><dd>{p.validUntil}</dd>
              </dl>
            </article>
          ))}
          <div className="row" style={{ marginTop: "1rem" }}>
            <button type="button" className="btn secondary" onClick={resetSearch}>
              Verify another product
            </button>
            <ReadAloud
              compact
              label="Read results aloud"
              text={state.items
                .map(
                  (p) =>
                    `${p.name}. Status: ${p.status}. Registration number: ${p.regNo}. Type: ${p.type}. Company: ${p.company}. Valid until: ${p.validUntil}.`
                )
                .join(" ")}
            />
          </div>
        </>
      )}

      {state.kind === "empty" && (
        <div className="notice" role="alert">
          <strong>No registered product matches “{state.query}”.</strong>
          <p style={{ margin: ".25rem 0 0" }}>This could mean the product is not registered, or the spelling differs. Try:</p>
          <ul>
            <li>Checking the spelling or using only the brand or generic name.</li>
            <li>Entering the registration number printed on the label.</li>
            <li>Selecting “All types” in the product filter.</li>
            <li>If you still find nothing, <a href="#report">report the product</a> — it may be unregistered.</li>
          </ul>
          <button type="button" className="btn secondary" style={{ marginTop: ".75rem" }} onClick={resetSearch}>
            Verify another product
          </button>
        </div>
      )}
    </form>
  );
}
