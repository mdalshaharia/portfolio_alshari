// components/project/GlanceBar.jsx
// The "at a glance" strip: who it was for, your role, when, how long.

import { Container } from "./ui";

export default function GlanceBar({ project }) {
  const facts = [
    ["Client", project.client],
    ["Role", project.role],
    ["Year", project.year],
    ["Duration", project.duration],
    ["Category", project.category],
  ].filter(([, value]) => value);

  if (!facts.length) return null;

  return (
    <Container className="mt-10">
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-8 gap-y-6 border-y border-[var(--line)] py-6">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">{label}</dt>
            <dd className="mt-1.5 text-[14px]">{value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}