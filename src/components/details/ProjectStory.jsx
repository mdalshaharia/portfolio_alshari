// components/project/ProjectStory.jsx
// Overview, problem -> solution, and key features. Sections with no data are skipped.

import { SectionTitle } from "./ui";

function Card({ index, title, children, accent }) {
  return (
    <div
      className={`rounded-[6px] border bg-[var(--cream-light)] p-6 ${accent ? "border-[var(--brown)]" : "border-[var(--line)]"}`}
    >
      <p className="text-[11px] tabular-nums tracking-[0.2em] text-[var(--brown-soft)]">{index}</p>
      <h3 className="font-display mt-2 text-[28px] leading-none tracking-[-0.02em]">{title}</h3>
      <p className="mt-4 text-[14px] leading-relaxed text-[var(--brown-soft)]">{children}</p>
    </div>
  );
}

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brown)]" fill="none">
      <path d="m4 10.5 3.5 3.5L16 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectStory({ project }) {
  const { overview, problem, solution, features = [] } = project;

  return (
    <div className="grid gap-14">
      {overview && (
        <section aria-labelledby="overview-title">
          <SectionTitle id="overview-title" eyebrow="Overview">
            About the project
          </SectionTitle>
          <p className="mt-5 text-[18px] leading-[1.7]">{overview}</p>
        </section>
      )}

      {(problem || solution) && (
        <section aria-label="Problem and solution" className="grid gap-4 sm:grid-cols-2">
          {problem && (
            <Card index="01" title="The problem">
              {problem}
            </Card>
          )}
          {solution && (
            <Card index="02" title="The solution" accent>
              {solution}
            </Card>
          )}
        </section>
      )}

      {features.length > 0 && (
        <section aria-labelledby="features-title">
          <SectionTitle id="features-title" eyebrow="Features">
            What it does
          </SectionTitle>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="flex gap-3 border-b border-[var(--line)] py-3 text-[14px]">
                <Check />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}