"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { Product } from "./data";
import { useStored } from "./useStored";
import ReadAloud from "./ReadAloud";
import { useLang } from "./i18n";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "results"; items: Product[] }
  | { kind: "empty"; query: string }
  | { kind: "invalid" }
  | { kind: "error"; message: string };

const badge = { Valid: "ok", Expired: "bad", Suspended: "warn" } as const;

export default function VerifyPortal() {
  const { t } = useLang();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [recent, setRecent] = useStored<string[]>("recent-verify-searches", []);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q, mode: "suggest" });
        if (type) params.set("type", type);
        const res = await fetch(`/api/products?${params}`, { signal: ctrl.signal });
        if (res.ok) {
          const data = (await res.json()) as { items: Product[] };
          setSuggestions(data.items);
        }
      } catch {}
    }, 150);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, type]);

  function resetSearch() {
    setQuery("");
    setType("");
    setOpen(false);
    setActive(-1);
    setSuggestions([]);
    setState({ kind: "idle" });
    inputRef.current?.focus();
  }

  async function search(q = query) {
    const term = q.trim();
    if (term.length < 2) {
      setState({ kind: "invalid" });
      return;
    }
    setOpen(false);
    setState({ kind: "loading" });
    setRecent((prev) => [term, ...prev.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 5));
    try {
      const params = new URLSearchParams({ q: term });
      if (type) params.set("type", type);
      const res = await fetch(`/api/products?${params}`);
      if (!res.ok) throw new Error("Failed to reach verification service.");
      const data = (await res.json()) as { items: Product[] };
      setState(data.items.length ? { kind: "results", items: data.items } : { kind: "empty", query: term });
    } catch {
      setState({ kind: "error", message: "Could not reach the verification API. Please try again." });
    }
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
      <h2 id={`${id}-h`}>{t("verifyTitle")}</h2>
      <p className="hint">{t("verifyHint")}</p>
      <div className="row">
        <div className="field">
          <label htmlFor={`${id}-q`}>{t("verifyQueryLabel")}</label>
          <input
            ref={inputRef}
            id={`${id}-q`}
            type="text"
            value={query}
            placeholder={t("verifyPlaceholder")}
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
          <label htmlFor={`${id}-t`}>{t("verifyTypeLabel")}</label>
          <select id={`${id}-t`} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t("allTypes")}</option>
            <option value="Drug">{t("typeDrug")}</option>
            <option value="Food">{t("typeFood")}</option>
            <option value="Cosmetic">{t("typeCosmetic")}</option>
            <option value="Medical Device">{t("typeDevice")}</option>
          </select>
        </div>
        <button className="btn" type="submit" disabled={state.kind === "loading"}>{t("verifyBtn")}</button>
      </div>

      {recent.length > 0 && (
        <div className="recent" aria-label="Recent searches">
          <span className="recent-label">{t("recentLabel")}</span>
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
              {t("clearRecent")}
            </button>
          </div>
        </div>
      )}

      <div className="status" role="status" aria-live="polite">
        {state.kind === "loading" && <span><span className="spinner" aria-hidden="true" />{t("searching")}</span>}
        {state.kind === "results" && <strong>{state.items.length} {t("recordsFound")}</strong>}
        {state.kind === "invalid" && <span id={`${id}-err`} style={{ color: "var(--red)", fontWeight: 700 }}>{t("invalidQuery")}</span>}
        {state.kind === "error" && <span style={{ color: "var(--red)", fontWeight: 700 }}>{state.message}</span>}
      </div>

      {state.kind === "results" && (
        <>
          {state.items.map((p) => (
            <article className="result" key={p.regNo}>
              <h3 style={{ margin: 0 }}>{p.name} <span className={`badge ${badge[p.status]}`}>{p.status}</span></h3>
              <dl>
                <dt>{t("regNo")}</dt><dd>{p.regNo}</dd>
                <dt>{t("type")}</dt><dd>{p.type}</dd>
                <dt>{t("company")}</dt><dd>{p.company}</dd>
                <dt>{t("validUntil")}</dt><dd>{p.validUntil}</dd>
              </dl>
            </article>
          ))}
          <div className="row" style={{ marginTop: "1rem" }}>
            <button type="button" className="btn secondary" onClick={resetSearch}>
              {t("verifyAnother")}
            </button>
            <ReadAloud
              compact
              label={t("readResults")}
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
          <strong>{t("noMatchPrefix")} “{state.query}”.</strong>
          <p style={{ margin: ".25rem 0 0" }}>{t("noMatchHint")}</p>
          <ul>
            <li>{t("tip1")}</li>
            <li>{t("tip2")}</li>
            <li>{t("tip3")}</li>
            <li>{t("tip4Start")} <a href="#report">{t("tip4Link")}</a> {t("tip4End")}</li>
          </ul>
          <button type="button" className="btn secondary" style={{ marginTop: ".75rem" }} onClick={resetSearch}>
            {t("verifyAnother")}
          </button>
        </div>
      )}
    </form>
  );
}
