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
  unauthorized: "Check your admin key to verify availability.",
  error: "Couldn't check availability right now.",
};

export default function ProjectForm() {
  const form = useProjectForm();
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

    if (result === "no-key") document.getElementById("admin-key")?.focus();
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
  if (form.created) {
    return (
      <div className="mx-auto grid min-h-[80vh] max-w-full place-items-center px-6 pt-24 text-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--brown-soft)]">Project created</p>
          <h1 className="font-display mt-3 text-[clamp(2.75rem,8vw,5rem)] leading-[0.95] tracking-[-0.04em]">
            {form.created.title}
          </h1>
          <p className="mt-4 text-[14px] text-[var(--brown-soft)]">
            {form.created.id && (
              <>
                <span className="text-[var(--brown)]">{form.created.id}</span> ·{" "}
              </>
            )}
            /projects/{form.created.slug}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/projects/${form.created.slug}`} className={btn.primary}>
              View project
            </Link>
            <button type="button" onClick={form.reset} className={btn.ghost}>
              Add another
            </button>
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
      : { text: "Changes are autosaved as a draft", tone: "muted" };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-32 pt-24 sm:px-6 lg:px-10">
      {/* Header */}
      <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--brown-soft)]">Admin</p>
          <h1 className="font-display mt-2 text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.04em]">
            Add project
          </h1>
        </div>

        <div className="w-full sm:w-72">
          <label htmlFor="admin-key" className="mb-1.5 block text-[12px] font-medium">
            Admin key
          </label>
          <input
            id="admin-key"
            type="password"
            autoComplete="off"
            value={form.adminKey}
            onChange={(e) => form.setAdminKey(e.target.value)}
            placeholder="Needed to save and upload"
            className="w-full rounded-[4px] border border-[var(--line)] bg-white/70 px-3 py-2 text-[14px] outline-none transition-colors placeholder:text-[#a39a88] focus:border-[var(--brown)]"
          />
        </div>
      </header>

      {form.restored && (
        <div
          role="status"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[var(--line)] bg-[var(--cream-light)] px-4 py-3 text-[13px]"
        >
          <span>We restored your unsaved draft.</span>
          <button type="button" onClick={form.reset} className={btn.small}>
            Start fresh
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
              hint={SLUG_HINTS[form.slugStatus] ?? SLUG_HINTS.idle}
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
            <Row>
              <TextInput label="Client" placeholder="CESPA, GSTU" {...bind("client")} />
              <TextInput label="Duration" placeholder="3 months" {...bind("duration")} />
            </Row>
            <Row>
              <TextInput label="Year" required type="number" inputMode="numeric" {...bind("year")} />
              <TextInput
                label="Order"
                type="number"
                inputMode="numeric"
                hint="Position on the portfolio page. Leave blank to add it last."
                {...bind("order")}
              />
            </Row>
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

          <Section title="Story" description="The case study content.">
            <TextArea label="Overview" rows={3} placeholder="What the project is and who it is for." {...bind("overview")} />
            <Row>
              <TextArea label="Problem" rows={4} placeholder="The need this project addressed." {...bind("problem")} />
              <TextArea label="Solution" rows={4} placeholder="How you approached and solved it." {...bind("solution")} />
            </Row>
            <ListEditor
              label="Key features"
              items={values.features}
              onChange={(v) => update("features", v)}
              makeItem={() => ""}
              addLabel="Add feature"
              emptyText="No features yet."
              renderRow={(_, i) => (
                <TextInput label={`Feature ${i + 1}`} hideLabel placeholder="Event listings" {...bind(`features.${i}`)} />
              )}
            />
            <ListEditor
              label="Results"
              description="Numbers or outcomes worth showing."
              items={values.results}
              onChange={(v) => update("results", v)}
              makeItem={() => ({ label: "", value: "" })}
              addLabel="Add result"
              emptyText="No results yet."
              renderRow={(_, i) => (
                <Row>
                  <TextInput label="Label" placeholder="Page load time" {...bind(`results.${i}.label`)} />
                  <TextInput label="Value" placeholder="< 2s" {...bind(`results.${i}.value`)} />
                </Row>
              )}
            />
          </Section>

          <Section title="Media" description="Upload an image or paste a path/URL. JPG, PNG, WebP or AVIF, up to 5 MB.">
            <ImageField label="Cover image" folder={values.slug} adminKey={form.adminKey} {...bind("cover.src")} />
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
                  <ImageField
                    label="Image"
                    folder={values.slug}
                    adminKey={form.adminKey}
                    {...bind(`gallery.${i}.src`)}
                  />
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
            <TextInput
              label="Case study page"
              placeholder={`/projects/${values.slug || "your-slug"}`}
              hint="Leave blank to use the default."
              {...bind("links.caseStudy")}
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
              onClick={() => window.confirm("Clear the whole form and the saved draft?") && form.reset()}
            >
              Reset
            </button>
            <button type="submit" form="project-form" className={btn.primary} disabled={form.submitting}>
              {form.submitting && <Spinner />}
              {form.submitting ? "Saving…" : "Save project"}
              {!form.submitting && <kbd className="hidden text-[11px] font-normal opacity-60 sm:inline">Ctrl S</kbd>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}