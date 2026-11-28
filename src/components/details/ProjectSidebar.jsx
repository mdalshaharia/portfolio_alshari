// components/project/ProjectSidebar.jsx
// Tech stack, team and tags in one compact card (sticky on desktop).

import { Chip, Eyebrow } from "./ui";

const GROUP_LABELS = { frontend: "Frontend", backend: "Backend", database: "Database", tools: "Tools" };

export default function ProjectSidebar({ project }) {
  const { stack = {}, team = [], tags = [] } = project;

  const groups = Object.entries(GROUP_LABELS)
    .map(([key, label]) => [label, stack[key] ?? []])
    .filter(([, items]) => items.length);

  if (!groups.length && !team.length && !tags.length) return null;

  return (
    <aside
      aria-label="Project facts"
      className="grid content-start gap-7 rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)] p-5 lg:sticky lg:top-24 lg:self-start"
    >
      {groups.length > 0 && (
        <section>
          <Eyebrow>Tech stack</Eyebrow>
          <div className="mt-4 grid gap-4">
            {groups.map(([label, items]) => (
              <div key={label}>
                <p className="mb-2 text-[12px] text-[var(--brown-soft)]">{label}</p>
                <ul className="flex flex-wrap gap-1.5">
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

      {team.length > 0 && (
        <section>
          <Eyebrow>Team</Eyebrow>
          <ul className="mt-4 grid gap-3">
            {team.map((member) => (
              <li key={member.name} className="text-[14px]">
                {member.name}
                {member.role && <span className="block text-[12px] text-[var(--brown-soft)]">{member.role}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {tags.length > 0 && (
        <section>
          <Eyebrow>Tags</Eyebrow>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-[12px] text-[var(--brown-soft)]">
            {tags.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}