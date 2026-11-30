// hooks/useProjectForm.js
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { revalidateProjects } from "../lib/actions";
import { checkSlug, createProject, updateProject } from "../lib/api";
import { cleanProject, emptyProject, slugify, validateProject, withDefaults } from "../lib/projectSchema";

const DRAFT_KEY = "admin:new-project:draft:v1";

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
function withShape(draft, base = emptyProject()) {
  return {
    ...base,
    ...draft,
    stack: { ...base.stack, ...draft.stack },
    cover: { ...base.cover, ...draft.cover },
    links: { ...base.links, ...draft.links },
    seo: { ...base.seo, ...draft.seo },
  };
}

// A project document -> the shape the form edits
function fromProject(project) {
  if (!project) return emptyProject();
  const base = emptyProject();
  const cleaned = cleanProject(project);
  return {
    ...base,
    ...cleaned,
    year: cleaned.year == null ? "" : String(cleaned.year),
    stack: { ...base.stack, ...cleaned.stack },
    cover: { ...base.cover, ...cleaned.cover },
    links: { ...base.links, ...cleaned.links },
    seo: { ...base.seo, ...cleaned.seo },
  };
}

const projectIdOf = (project) => project?._id?.toString?.() || project?.id || project?.slug || "";

export default function useProjectForm({ project = null } = {}) {
  const editing = Boolean(project);
  const projectId = projectIdOf(project);
  const draftKey = editing ? `admin:edit-project:${projectId}:draft:v1` : DRAFT_KEY;

  const [initialValues] = useState(() => fromProject(project));
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [showAll, setShowAll] = useState(false); // show every error after a submit attempt
  const [serverErrors, setServerErrors] = useState({});

  const [hydrated, setHydrated] = useState(false);
  const [restored, setRestored] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  const [slugCheck, setSlugCheck] = useState({ key: "", status: "idle" }); // idle | checking | available | taken | unauthorized | error

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: "error" | "success", message }
  const [created, setCreated] = useState(null);
  const [saved, setSaved] = useState(null);

  const [pristineJson, setPristineJson] = useState(() => JSON.stringify(initialValues));
  const [originalSlug, setOriginalSlug] = useState(initialValues.slug);
  const slugEdited = useRef(editing); // in edit mode the title never rewrites the URL on its own
  const baseline = useRef(initialValues);

  /* ---------- load draft once ---------- */
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const stored = localStorage.getItem(draftKey);
        if (stored) {
          const draft = withShape(JSON.parse(stored), initialValues);
          setValues(draft);
          slugEdited.current = editing || (Boolean(draft.slug) && draft.slug !== slugify(draft.title));
          if (JSON.stringify(draft) !== JSON.stringify(initialValues)) setRestored(true);
        }
      } catch {
        /* storage unavailable: just start blank */
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, [draftKey, editing, initialValues]);

  /* ---------- autosave draft (debounced) ---------- */
  useEffect(() => {
    if (!hydrated || created || saved) return;
    if (JSON.stringify(values) === pristineJson) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(draftKey, JSON.stringify(values));
        setSavedAt(Date.now());
      } catch {
        /* storage full or blocked */
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [values, hydrated, created, saved, draftKey, pristineJson]);

  /* ---------- live slug availability ---------- */
  const slugValue = slugify(values.slug);
  // While editing, the project's own slug is always available.
  const slugCheckable = slugValue.length >= 2 && !(editing && slugValue === slugify(originalSlug));
  const slugCheckKey = slugValue;
  const slugStatus = slugCheckable ? (slugCheck.key === slugCheckKey ? slugCheck.status : "checking") : "idle";

  useEffect(() => {
    if (!slugCheckable) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const status = await checkSlug(slugValue, controller.signal, editing ? projectId : undefined);
        setSlugCheck({ key: slugCheckKey, status });
      } catch (err) {
        if (err.name !== "AbortError") setSlugCheck({ key: slugCheckKey, status: "error" });
      }
    }, 450);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [slugValue, slugCheckable, slugCheckKey, editing, projectId]);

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

  /* ---------- submit ---------- */
  // Returns "ok" | "invalid" | "failed" so the UI can focus the right thing
  const submit = useCallback(async () => {
    setShowAll(true);

    const { data, errors: found } = validateProject(values);
    if (Object.keys(found).length) {
      setStatus({ type: "error", message: "Please fix the highlighted fields." });
      return "invalid";
    }

    const slugChanged = slugify(data.slug) !== slugify(originalSlug);
    if (slugChanged && slugStatus === "taken") {
      setStatus({ type: "error", message: "That slug is already in use." });
      return "invalid";
    }

    setSubmitting(true);
    setStatus(null);
    try {
      // Send the cleaned, final project: right types, empty rows removed, defaults filled in
      const payload = withDefaults(data);
      const { ok, json } = editing
        ? await updateProject(projectId, payload)
        : await createProject(payload);

      if (ok) {
        try {
          localStorage.removeItem(draftKey);
        } catch {
          /* ignore */
        }

        // The cached pages are tagged "projects"; expire them so the edit is visible right away.
        try {
          await revalidateProjects();
        } catch {
          /* cache will refresh on its own */
        }

        if (editing) {
          const next = json.project ? fromProject(json.project) : withDefaults(data);
          setValues(next);
          baseline.current = next;
          setPristineJson(JSON.stringify(next));
          setOriginalSlug(next.slug);
          setRestored(false);
          setSaved({
            id: json.project?._id?.toString?.() ?? json.project?.id ?? projectId,
            slug: next.slug,
            title: next.title,
          });
        } else {
          setCreated(json.project ?? { slug: data.slug, title: data.title });
        }
        return "ok";
      }

      if (json.errors) setServerErrors(json.errors);
      setStatus({ type: "error", message: json.error || "Something went wrong. Please try again." });
      return json.errors ? "invalid" : "failed";
    } catch {
      setStatus({ type: "error", message: "Can't reach the server. Your changes are safe, try again." });
      return "failed";
    } finally {
      setSubmitting(false);
    }
  }, [values, slugStatus, editing, projectId, draftKey, originalSlug]);

  /* ---------- reset ---------- */
  const reset = useCallback(() => {
    const base = editing ? baseline.current : emptyProject();
    setValues(base);
    setTouched({});
    setShowAll(false);
    setServerErrors({});
    setStatus(null);
    setCreated(null);
    setSaved(null);
    setRestored(false);
    setPristineJson(JSON.stringify(base));
    setOriginalSlug(base.slug);
    slugEdited.current = editing;
    try {
      localStorage.removeItem(draftKey);
    } catch {
      /* ignore */
    }
  }, [editing, draftKey]);

  const dismissSaved = useCallback(() => {
    setSaved(null);
    setStatus(null);
  }, []);

  const dirty = JSON.stringify(values) !== pristineJson;

  return {
    values,
    update,
    touch,
    error,
    slugStatus,
    submitting,
    submit,
    reset,
    restored,
    savedAt,
    dirty,
    status,
    created,
    saved,
    dismissSaved,
  };
}
