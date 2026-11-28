// components/project/ProjectSidebar.jsx
// Compact tech-stack card with team and tags shown alongside.

import { Chip, Eyebrow } from "./ui";

const GROUP_LABELS = { frontend: "Frontend", backend: "Backend", database: "Database", tools: "Tools" };

export default function ProjectSidebar({ project }) {
  const stack = project.stack ?? {};
  const team = Array.isArray(project.team) ? project.team : [];
  const tags = Array.isArray(project.tags) ? project.tags : [];

  const groups = Object.entries(GROUP_LABELS)
    .map(([key, label]) => [label, Array.isArray(stack[key]) ? stack[key] : []])
    .filter(([, items]) => items.length);

  if (!groups.length && !team.length && !tags.length) return null;

  return (
    <aside
      aria-label="Project facts"
      className="rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)] p-5 sm:p-6"
    >
      {groups.length > 0 && (
        <section>
          <Eyebrow>Tech stack</Eyebrow>
          <div className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map(([label, items]) => (
              <div key={label}>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--brown-soft)]">
                  {label}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {(team.length > 0 || tags.length > 0) && (
        <div className="mt-6 grid gap-6 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
          {team.length > 0 && (
            <section>
              <Eyebrow>Team</Eyebrow>
              <ul className="mt-3 grid gap-2">
                {team.map((member) => (
                  <li key={member.name} className="text-[13px] leading-snug">
                    {member.name}
                    {member.role && (
                      <span className="block text-[12px] text-[var(--brown-soft)]">{member.role}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tags.length > 0 && (
            <section>
              <Eyebrow>Tags</Eyebrow>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-[var(--brown-soft)]">
                {tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </aside>
  );
}
