// components/admin/ProjectForm.jsx
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import useProjectForm, { getIn } from "@/hooks/useProjectForm";
import { CATEGORIES, LIMITS, STACK_GROUPS, STATUSES, slugify } from "@/lib/projectSchema";
import { siteConfig } from "@/data/siteData";
import { Row, Section, Select, Spinner, TextArea, TextInput, Toggle, btn } from "./fields";
import { ImageField, ListEditor, TagInput } from "./editors";
import ProjectPreview from "./ProjectPreview";

const SLUG_HINTS = {
  idle: "Auto-filled from the title. Edit it if you like.",
  checking: "Checking availability…",
  available: "✓ Available",
  unauthorized: "Your admin session expired. Sign in again.",
  error: "Couldn't check availability right now.",
};

export default function ProjectForm({ project = null }) {
  const editing = Boolean(project);
  const form = useProjectForm({ project });
  const { values, update, touch, error } = form;

  // bind("team.0.name") -> { name, value, onChange, onBlur, error }
  const bind = (name) => ({
    name,
    value: getIn(values, name) ?? "",
    onChange: (v) => update(name, v),
    onBlur: () => touch(name),
    error: error(name),
  });

  async function handleSubmit(e) {
    e?.preventDefault();
    const result = await form.submit();

    if (result === "invalid") {
      // wait for the errors to render, then jump to the first one
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.querySelector('[aria-invalid="true"]');
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
          el?.focus({ preventScroll: true });
        }),
      );
    }
  }

  // Ctrl/Cmd + S saves
  const submitRef = useRef(handleSubmit);
  useEffect(() => {
    submitRef.current = handleSubmit;
  });
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        submitRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- success screen ---------- */
  const savedProject = form.saved ?? form.created;
  if (savedProject) {
    const justSaved = Boolean(form.saved);
    return (
      <div className="mx-auto grid min-h-[80vh] max-w-full place-items-center px-6 pt-24 text-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--brown-soft)]">
            {justSaved ? "Project updated" : "Project created"}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.75rem,8vw,5rem)] leading-[0.95] tracking-[-0.04em]">
            {savedProject.title}
          </h1>
          <p className="mt-4 text-[14px] text-[var(--brown-soft)]">
            {savedProject.id && (
              <>
                <span className="text-[var(--brown)]">{savedProject.id}</span> ·{" "}
              </>
            )}
            /projects/{savedProject.slug}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/projects/${savedProject.slug}`} className={btn.primary}>
              View project
            </Link>
            {justSaved ? (
              <button type="button" onClick={form.dismissSaved} className={btn.ghost}>
                Keep editing
              </button>
            ) : (
              <button type="button" onClick={form.reset} className={btn.ghost}>
                Add another
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const slugError = error("slug") || (form.slugStatus === "taken" ? "This slug is already in use." : undefined);

  const footerMessage = form.status
    ? { text: form.status.message, tone: form.status.type }
    : form.dirty && form.savedAt
      ? { text: "Draft autosaved on this device", tone: "muted" }
      : form.dirty
        ? { text: "Unsaved changes", tone: "muted" }
        : editing
          ? { text: "No unsaved changes", tone: "muted" }
          : { text: "Changes are autosaved as a draft", tone: "muted" };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-32 pt-24 sm:px-6 lg:px-10">
      {/* Header */}
      <header className="mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--brown-soft)]">Admin</p>
          <h1 className="font-display mt-2 text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.04em]">
            {editing ? "Edit project" : "Add project"}
          </h1>
          {editing && (
            <p className="mt-2 text-[14px] text-[var(--brown-soft)]">
              {values.title}
              <span className="mx-2 opacity-40">·</span>
              <Link href={`/projects/${values.slug}`} className="underline underline-offset-4 hover:text-[var(--brown)]">
                View live
              </Link>
            </p>
          )}
        </div>
      </header>

      {form.restored && (
        <div
          role="status"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[var(--line)] bg-[var(--cream-light)] px-4 py-3 text-[13px]"
        >
          <span>{editing ? "We restored your unsaved changes." : "We restored your unsaved draft."}</span>
          <button type="button" onClick={form.reset} className={btn.small}>
            {editing ? "Discard changes" : "Start fresh"}
          </button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <form id="project-form" onSubmit={handleSubmit} noValidate className="grid gap-6">
          <Section title="Basics" description="What the project is called and how it's introduced.">
            <TextInput label="Title" required maxLength={LIMITS.title} placeholder="CESPA Website" {...bind("title")} />
            <TextInput
              label="Slug"
              required
              prefix="/projects/"
              hint={
                editing && form.slugStatus === "idle"
                  ? "This is the project URL. Changing it will change the link."
                  : (SLUG_HINTS[form.slugStatus] ?? SLUG_HINTS.idle)
              }
              {...bind("slug")}
              error={slugError}
              onChange={(v) => update("slug", v.toLowerCase().replace(/[^a-z0-9-]+/g, "-"))}
              onBlur={() => {
                update("slug", slugify(values.slug || values.title));
                touch("slug");
              }}
            />
            <TextInput
              label="Tagline"
              maxLength={LIMITS.tagline}
              placeholder="One home for events, news and membership."
              {...bind("tagline")}
            />
            <TextArea
              label="Summary"
              required
              rows={3}
              maxLength={LIMITS.summary}
              placeholder="The official website of the Civil Engineering Association of Students & Professionals."
              {...bind("summary")}
            />
          </Section>

          <Section title="Details" description="Context that helps visitors and the filters on your portfolio page.">
            <Row>
              <Select label="Category" required options={CATEGORIES} {...bind("category")} />
              <Select label="Status" options={STATUSES} {...bind("status")} />
            </Row>
            <TextInput label="Year" required type="number" inputMode="numeric" {...bind("year")} />
            <Toggle
              name="featured"
              label="Featured"
              description="Highlight this project on the home page."
              checked={values.featured}
              onChange={(v) => update("featured", v)}
            />
          </Section>

          <Section title="Your part" description="What you did, and who else was involved.">
            <TextInput label="Your role" placeholder="Designer & full-stack developer" {...bind("role")} />
            <ListEditor
              label="Team"
              items={values.team}
              onChange={(v) => update("team", v)}
              makeItem={() => ({ name: "", role: "" })}
              addLabel="Add person"
              emptyText="Worked alone? Leave this empty."
              renderRow={(_, i) => (
                <Row>
                  <TextInput label="Name" placeholder="Alshari" {...bind(`team.${i}.name`)} />
                  <TextInput label="Role" placeholder="Design & development" {...bind(`team.${i}.role`)} />
                </Row>
              )}
            />
          </Section>

          <Section title="Tech stack" description="Type and press Enter, or pick a suggestion.">
            <div className="grid gap-4 sm:grid-cols-2">
              {STACK_GROUPS.map((group) => (
                <TagInput
                  key={group.key}
                  label={group.label}
                  suggestions={group.suggestions}
                  {...bind(`stack.${group.key}`)}
                />
              ))}
            </div>
          </Section>

          <Section title="Media" description="Upload an image or paste a path/URL. JPG, PNG, WebP or AVIF, up to 5 MB.">
            <ImageField label="Cover image" folder={values.slug} {...bind("cover.src")} />
            <TextInput label="Cover alt text" placeholder="CESPA homepage on desktop" {...bind("cover.alt")} />
            <ListEditor
              label="Gallery"
              items={values.gallery}
              onChange={(v) => update("gallery", v)}
              makeItem={() => ({ src: "", alt: "", caption: "" })}
              addLabel="Add image"
              emptyText="No gallery images yet."
              renderRow={(_, i) => (
                <div className="grid gap-3">
                  <ImageField label="Image" folder={values.slug} {...bind(`gallery.${i}.src`)} />
                  <Row>
                    <TextInput label="Alt text" placeholder="Events page" {...bind(`gallery.${i}.alt`)} />
                    <TextInput label="Caption" placeholder="Events" {...bind(`gallery.${i}.caption`)} />
                  </Row>
                </div>
              )}
            />
          </Section>

          <Section title="Links">
            <TextInput label="Live site" type="url" placeholder="https://example.com" {...bind("links.live")} />
            <TextInput
              label="Repository"
              type="url"
              placeholder="https://github.com/username/repo"
              {...bind("links.repo")}
            />
          </Section>

          <Section title="Discovery & SEO" description="Tags power filtering. SEO text is what Google shows.">
            <TagInput
              label="Tags"
              transform={slugify}
              placeholder="react, tailwind, mongodb"
              hint="Lowercase, saved with hyphens. Up to 12."
              max={12}
              {...bind("tags")}
            />
            <TextInput
              label="SEO title"
              maxLength={LIMITS.seoTitle}
              placeholder={`${values.title.trim() || "Project title"} | ${siteConfig.name}`}
              {...bind("seo.title")}
            />
            <TextArea
              label="SEO description"
              rows={2}
              maxLength={LIMITS.seoDescription}
              placeholder={values.summary.trim().slice(0, LIMITS.seoDescription) || "Defaults to your summary."}
              {...bind("seo.description")}
            />
          </Section>
        </form>

        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
          <ProjectPreview values={values} />
        </aside>
      </div>

      {/* Action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[rgba(240,238,232,0.94)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <p
            aria-live="polite"
            className={`min-w-0 truncate text-[12px] ${
              footerMessage.tone === "error"
                ? "text-[#b4533a]"
                : footerMessage.tone === "success"
                  ? "text-[#4f7a3a]"
                  : "text-[var(--brown-soft)]"
            }`}
          >
            {footerMessage.text}
          </p>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className={btn.ghost}
              disabled={!form.dirty || form.submitting}
              onClick={() =>
                window.confirm(
                  editing ? "Discard your unsaved changes?" : "Clear the whole form and the saved draft?",
                ) && form.reset()
              }
            >
              Reset
            </button>
            <button type="submit" form="project-form" className={btn.primary} disabled={form.submitting}>
              {form.submitting && <Spinner />}
              {form.submitting ? "Saving…" : editing ? "Save changes" : "Save project"}
              {!form.submitting && <kbd className="hidden text-[11px] font-normal opacity-60 sm:inline">Ctrl S</kbd>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}