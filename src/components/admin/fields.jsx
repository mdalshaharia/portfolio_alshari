// components/admin/fields.jsx
// Small, reusable form primitives.
// Every control takes: label, name, value, onChange(value), onBlur, error, hint.

export const fieldId = (name) => `f-${String(name).replace(/\./g, "-")}`;

const control =
  "w-full rounded-[4px] border bg-white/70 px-3 py-2 text-[14px] text-[var(--brown)] outline-none transition-colors placeholder:text-[#a39a88] focus:border-[var(--brown)] disabled:opacity-60";

const borderFor = (error) => (error ? "border-[#b4533a]" : "border-[var(--line)]");

const describedBy = (name, error, hint) =>
  error ? `${fieldId(name)}-error` : hint ? `${fieldId(name)}-hint` : undefined;

/* ---------- Buttons ---------- */

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123] disabled:cursor-not-allowed disabled:opacity-60",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-[3px] border border-[var(--line)] px-4 py-2.5 text-[13px] text-[var(--brown)] transition-colors hover:border-[var(--brown)] disabled:opacity-60",
  small:
    "rounded-[3px] border border-[var(--line)] px-2.5 py-1 text-[12px] text-[var(--brown)] transition-colors hover:border-[var(--brown)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--line)]",
};

export function Spinner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Layout ---------- */

export function Section({ title, description, children }) {
  return (
    <section className="rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)] p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="font-display text-[28px] leading-none tracking-[-0.02em]">{title}</h2>
        {description && <p className="mt-2 text-[13px] text-[var(--brown-soft)]">{description}</p>}
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

export function Row({ children }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

/* ---------- Field wrapper (label + error/hint) ---------- */

function Counter({ value, max }) {
  const length = String(value ?? "").length;
  const near = length >= max * 0.9;
  return (
    <span className={`text-[11px] tabular-nums ${near ? "text-[#b4533a]" : "text-[var(--brown-soft)]"}`}>
      {length}/{max}
    </span>
  );
}

export function Field({ label, name, required, hint, error, counter, hideLabel, children }) {
  const id = fieldId(name);
  return (
    <div className="min-w-0">
      <div className={hideLabel ? "sr-only" : "mb-1.5 flex items-baseline justify-between gap-3"}>
        <label htmlFor={id} className="text-[12px] font-medium text-[var(--brown)]">
          {label}
          {required && <span className="text-[#b4533a]"> *</span>}
        </label>
        {!hideLabel && counter}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[12px] text-[#b4533a]">
          {error}
        </p>
      ) : hint ? (
        <div id={`${id}-hint`} className="mt-1.5 text-[12px] text-[var(--brown-soft)]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Controls ---------- */

export function TextInput({
  label, name, value, onChange, onBlur, error, hint, required, hideLabel, maxLength, prefix, ...rest
}) {
  return (
    <Field
      label={label}
      name={name}
      required={required}
      hint={hint}
      error={error}
      hideLabel={hideLabel}
      counter={maxLength ? <Counter value={value} max={maxLength} /> : null}
    >
      <div className="flex">
        {prefix && (
          <span className="flex items-center rounded-l-[4px] border border-r-0 border-[var(--line)] bg-[#ece9e0] px-3 text-[13px] text-[var(--brown-soft)]">
            {prefix}
          </span>
        )}
        <input
          {...rest}
          id={fieldId(name)}
          name={name}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy(name, error, hint)}
          className={`${control} ${borderFor(error)} ${prefix ? "rounded-l-none" : ""}`}
        />
      </div>
    </Field>
  );
}

export function TextArea({ label, name, value, onChange, onBlur, error, hint, required, maxLength, rows = 4, ...rest }) {
  return (
    <Field
      label={label}
      name={name}
      required={required}
      hint={hint}
      error={error}
      counter={maxLength ? <Counter value={value} max={maxLength} /> : null}
    >
      <textarea
        {...rest}
        id={fieldId(name)}
        name={name}
        rows={rows}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={`${control} ${borderFor(error)} resize-y leading-relaxed`}
      />
    </Field>
  );
}

export function Select({ label, name, value, onChange, onBlur, options, error, hint, required }) {
  return (
    <Field label={label} name={name} required={required} hint={hint} error={error}>
      <select
        id={fieldId(name)}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={`${control} ${borderFor(error)}`}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function Toggle({ label, description, name, checked, onChange }) {
  const id = fieldId(name);
  return (
    <div className="flex items-start justify-between gap-4 rounded-[4px] border border-[var(--line)] bg-white/70 px-3 py-2.5">
      <div>
        <label htmlFor={id} className="text-[13px] font-medium">
          {label}
        </label>
        {description && <p className="text-[12px] text-[var(--brown-soft)]">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-[var(--brown)]" : "bg-[#cfc9bb]"}`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-[var(--cream-light)] transition-transform ${checked ? "translate-x-4" : ""}`}
        />
      </button>
    </div>
  );
}