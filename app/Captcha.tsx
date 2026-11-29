"use client";
import { useId, useState } from "react";

/** Accessible text-based CAPTCHA (arithmetic question – no image, works with screen readers). */
export default function Captcha({ onChange }: { onChange: (ok: boolean) => void }) {
  const id = useId();
  const [a] = useState(() => 2 + Math.floor(Math.random() * 7));
  const [b] = useState(() => 2 + Math.floor(Math.random() * 7));
  return (
    <div className="field">
      <label htmlFor={id}>Human check: what is {a} plus {b}?</label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        required
        aria-describedby={`${id}-d`}
        onChange={(e) => onChange(e.target.value.trim() === String(a + b))}
      />
      <small id={`${id}-d`} className="muted">This text question confirms you are a person. No images are used.</small>
    </div>
  );
}
