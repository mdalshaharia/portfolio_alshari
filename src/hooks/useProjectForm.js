// hooks/useProjectForm.js
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { checkSlug, createProject } from "../lib/api";
import { emptyProject, slugify, validateProject, withDefaults } from "../lib/projectSchema";

const DRAFT_KEY = "admin:new-project:draft:v1";
const ADMIN_KEY_STORE = "admin:key";

/* ---------- tiny path helpers: "team.0.name" ---------- */

export function getIn(obj, path) {
  return String(path)
    .split(".")
    .reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function setIn(obj, path, value) {
  const [head, ...rest] = Array.isArray(path) ? path : String(path).split(".");
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  clone[head] = rest.length ? setIn(obj?.[head], rest, value) : value;
  return clone;
}

// Makes an old/partial saved draft safe to load
function withShape(draft) {
  const base = emptyProject();
  return {
    ...base,
    ...draft,
    stack: { ...base.stack, ...draft.stack },
    cover: { ...base.cover, ...draft.cover },
    links: { ...base.links, ...draft.links },
    seo: { ...base.seo, ...draft.seo },
  };
}

export default function useProjectForm() {
  const [values, setValues] = useState(emptyProject);
  const [touched, setTouched] = useState({});
  const [showAll, setShowAll] = useState(false); // show every error after a submit attempt
  const [serverErrors, setServerErrors] = useState({});

  const [hydrated, setHydrated] = useState(false);
  const [restored, setRestored] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  const [adminKey, setAdminKeyState] = useState("");
  const [slugStatus, setSlugStatus] = useState("idle"); // idle | checking | available | taken | unauthorized | error

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: "error" | "success", message }
  const [created, setCreated] = useState(null);

  const slugEdited = useRef(false); // once you edit the slug by hand, the title stops overwriting it
  const pristine = useRef(JSON.stringify(emptyProject()));

  /* ---------- load draft + admin key once ---------- */
  useEffect(() => {
    try {
      const key = sessionStorage.getItem(ADMIN_KEY_STORE);
      if (key) setAdminKeyState(key);

      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const draft = withShape(JSON.parse(saved));
        setValues(draft);
        slugEdited.current = Boolean(draft.slug) && draft.slug !== slugify(draft.title);
        if (JSON.stringify(draft) !== pristine.current) setRestored(true);
      }
    } catch {
      /* storage unavailable: just start blank */
    }
    setHydrated(true);
  }, []);

  /* ---------- autosave draft (debounced) ---------- */
  useEffect(() => {
    if (!hydrated || created) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
        setSavedAt(Date.now());
      } catch {
        /* storage full or blocked */
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [values, hydrated, created]);

  /* ---------- live slug availability ---------- */
  useEffect(() => {
    const slug = slugify(values.slug);
    if (!adminKey || slug.length < 2) {
      setSlugStatus("idle");
      return;
    }
    setSlugStatus("checking");
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setSlugStatus(await checkSlug(slug, adminKey, controller.signal));
      } catch (err) {
        if (err.name !== "AbortError") setSlugStatus("error");
      }
    }, 450);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [values.slug, adminKey]);

  /* ---------- editing ---------- */
  const update = useCallback((path, value) => {
    setServerErrors({});
    setStatus(null);
    setValues((prev) => {
      let next = setIn(prev, path, value);
      if (path === "title" && !slugEdited.current) next = { ...next, slug: slugify(value) };
      return next;
    });
    if (path === "slug") slugEdited.current = value !== "";
  }, []);

  const touch = useCallback((path) => setTouched((t) => (t[path] ? t : { ...t, [path]: true })), []);

  const { errors } = useMemo(() => validateProject(values), [values]);
  const error = useCallback(
    (path) => serverErrors[path] || (showAll || touched[path] ? errors[path] : undefined),
    [errors, serverErrors, showAll, touched],
  );

  const setAdminKey = useCallback((value) => {
    setAdminKeyState(value);
    try {
      sessionStorage.setItem(ADMIN_KEY_STORE, value);
    } catch {
      /* ignore */
    }
  }, []);

  /* ---------- submit ---------- */
  // Returns "ok" | "invalid" | "no-key" | "failed" so the UI can focus the right thing
  const submit = useCallback(async () => {
    setShowAll(true);

    const { data, errors: found } = validateProject(values);
    if (Object.keys(found).length) {
      setStatus({ type: "error", message: "Please fix the highlighted fields." });
      return "invalid";
    }
    if (!adminKey) {
      setStatus({ type: "error", message: "Enter your admin key at the top to save." });
      return "no-key";
    }
    if (slugStatus === "taken") {
      setStatus({ type: "error", message: "That slug is already in use." });
      return "invalid";
    }

    setSubmitting(true);
    setStatus(null);
    try {
      // Send the cleaned, final project: right types, empty rows removed, defaults filled in
      const { ok, json } = await createProject(withDefaults(data), adminKey);

      if (ok) {
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {
          /* ignore */
        }
        setCreated(json.project ?? { slug: data.slug, title: data.title });
        return "ok";
      }

      if (json.errors) setServerErrors(json.errors);
      setStatus({ type: "error", message: json.error || "Something went wrong. Please try again." });
      return json.errors ? "invalid" : "failed";
    } catch {
      setStatus({ type: "error", message: "Can't reach the server. Your draft is safe, try again." });
      return "failed";
    } finally {
      setSubmitting(false);
    }
  }, [values, adminKey, slugStatus]);

  /* ---------- reset ---------- */
  const reset = useCallback(() => {
    setValues(emptyProject());
    setTouched({});
    setShowAll(false);
    setServerErrors({});
    setStatus(null);
    setCreated(null);
    setRestored(false);
    slugEdited.current = false;
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const dirty = JSON.stringify(values) !== pristine.current;

  return {
    values,
    update,
    touch,
    error,
    adminKey,
    setAdminKey,
    slugStatus,
    submitting,
    submit,
    reset,
    restored,
    savedAt,
    dirty,
    status,
    created,
  };
}