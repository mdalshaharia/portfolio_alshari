// components/admin/editors.jsx
"use client";

import { useRef, useState } from "react";
import { uploadImage } from "../../lib/api";
import { Field, btn, fieldId } from "./fields";

/* ------------------------------------------------------------------
   TagInput: chips. Enter or comma adds, Backspace removes the last.
------------------------------------------------------------------- */

export function TagInput({
  label, name, value, onChange, onBlur, error, hint,
  suggestions = [], transform = (s) => s, placeholder = "Type and press Enter", max = 20,
}) {
  const [draft, setDraft] = useState("");
  const id = fieldId(name);

  const addMany = (text) => {
    const parts = text.split(",").map((p) => transform(p.trim())).filter(Boolean);
    if (!parts.length) return;
    const next = [...value];
    for (const part of parts) {
      const exists = next.some((t) => t.toLowerCase() === part.toLowerCase());
      if (!exists && next.length < max) next.push(part);
    }
    onChange(next);
    setDraft("");
  };

  const handleChange = (e) => {
    // Picking an option from the suggestion list adds it straight away
    if (e.nativeEvent.inputType === "insertReplacementText") addMany(e.target.value);
    else setDraft(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addMany(draft);
    } else if (e.key === "Backspace" && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <Field label={label} name={name} hint={hint} error={error}>
      <div
        className={`flex min-h-[42px] flex-wrap items-center gap-1.5 rounded-[4px] border bg-white/70 px-2 py-1.5 transition-colors focus-within:border-[var(--brown)] ${error ? "border-[#b4533a]" : "border-[var(--line)]"}`}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-[3px] bg-[var(--brown)] py-0.5 pl-2 pr-1 text-[12px] text-[var(--cream-light)]"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(value.filter((t) => t !== tag))}
              aria-label={`Remove ${tag}`}
              className="grid h-4 w-4 place-items-center text-[14px] leading-none opacity-70 hover:opacity-100"
            >
              ×
            </button>
          </span>
        ))}
        <input
          id={id}
          list={suggestions.length ? `${id}-list` : undefined}
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            addMany(draft);
            onBlur?.();
          }}
          placeholder={value.length ? "" : placeholder}
          aria-invalid={error ? "true" : undefined}
          className="min-w-[120px] flex-1 bg-transparent px-1 py-0.5 text-[14px] outline-none placeholder:text-[#a39a88]"
        />
      </div>
      {suggestions.length > 0 && (
        <datalist id={`${id}-list`}>
          {suggestions
            .filter((s) => !value.includes(s))
            .map((s) => (
              <option key={s} value={s} />
            ))}
        </datalist>
      )}
    </Field>
  );
}

/* ------------------------------------------------------------------
   ListEditor: repeatable rows with add / remove / move up / move down.
   renderRow(item, index) draws the fields for one row.
------------------------------------------------------------------- */

export function ListEditor({
  label, description, items, onChange, makeItem, renderRow,
  addLabel = "Add item", emptyText = "Nothing added yet.",
}) {
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <p className="text-[12px] font-medium text-[var(--brown)]">{label}</p>
      {description && <p className="mt-0.5 text-[12px] text-[var(--brown-soft)]">{description}</p>}

      {items.length === 0 ? (
        <p className="mt-2 rounded-[4px] border border-dashed border-[var(--line)] px-3 py-4 text-[13px] text-[var(--brown-soft)]">
          {emptyText}
        </p>
      ) : (
        <ul className="mt-2 grid gap-3">
          {items.map((item, i) => (
            <li key={i} className="rounded-[4px] border border-[var(--line)] bg-white/40 p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] tabular-nums tracking-[0.18em] text-[var(--brown-soft)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex gap-1.5">
                  <button type="button" className={btn.small} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                    ↑
                  </button>
                  <button type="button" className={btn.small} onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down">
                    ↓
                  </button>
                  <button type="button" className={btn.small} onClick={() => remove(i)}>
                    Remove
                  </button>
                </div>
              </div>
              {renderRow(item, i)}
            </li>
          ))}
        </ul>
      )}

      <button type="button" onClick={() => onChange([...items, makeItem()])} className={`${btn.ghost} mt-3`}>
        + {addLabel}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------
   ImageField: paste a path/URL, drop a file, or click Upload.
------------------------------------------------------------------- */

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_MB = 5;

export function ImageField({ label, name, value, onChange, onBlur, error, hint, adminKey, folder }) {
  const [state, setState] = useState({ uploading: false, message: "", broken: false });
  const fileRef = useRef(null);

  async function upload(file) {
    if (!file) return;
    if (!ALLOWED.includes(file.type)) return setState({ uploading: false, broken: false, message: "Use a JPG, PNG, WebP or AVIF image." });
    if (file.size > MAX_MB * 1024 * 1024) return setState({ uploading: false, broken: false, message: `Image must be ${MAX_MB} MB or smaller.` });
    if (!adminKey) return setState({ uploading: false, broken: false, message: "Enter your admin key at the top first." });

    setState({ uploading: true, broken: false, message: "" });
    try {
      onChange(await uploadImage(file, folder || "misc", adminKey));
      setState({ uploading: false, broken: false, message: "" });
    } catch (err) {
      setState({ uploading: false, broken: false, message: err.message || "Upload failed." });
    }
  }

  return (
    <Field label={label} name={name} hint={hint} error={error || state.message}>
      <div className="grid gap-3 sm:grid-cols-[170px_1fr]">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            upload(e.dataTransfer.files?.[0]);
          }}
          className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-dashed border-[var(--line)] bg-[#ece9e0]"
        >
          {value && !state.broken ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              onError={() => setState((s) => ({ ...s, broken: true }))}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center px-3 text-center text-[11px] text-[var(--brown-soft)]">
              {value ? "Can't preview this path" : "Drop an image here"}
            </div>
          )}
          {state.uploading && (
            <div className="absolute inset-0 grid place-items-center bg-[rgba(74,63,46,0.55)] text-[12px] text-[var(--cream-light)]">
              Uploading…
            </div>
          )}
        </div>

        <div className="grid content-start gap-2">
          <input
            id={fieldId(name)}
            value={value}
            onChange={(e) => {
              setState({ uploading: false, broken: false, message: "" });
              onChange(e.target.value);
            }}
            onBlur={onBlur}
            placeholder="/images/project/cover.jpg or https://…"
            aria-invalid={error ? "true" : undefined}
            className={`w-full rounded-[4px] border bg-white/70 px-3 py-2 text-[14px] outline-none transition-colors placeholder:text-[#a39a88] focus:border-[var(--brown)] ${error ? "border-[#b4533a]" : "border-[var(--line)]"}`}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn.small} onClick={() => fileRef.current?.click()} disabled={state.uploading}>
              {state.uploading ? "Uploading…" : "Upload image"}
            </button>
            {value && (
              <button type="button" className={btn.small} onClick={() => onChange("")}>
                Remove
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={ALLOWED.join(",")}
            tabIndex={-1}
            className="sr-only"
            onChange={(e) => {
              upload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
    </Field>
  );
}