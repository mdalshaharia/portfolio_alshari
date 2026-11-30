// components/about/Timeline.jsx
// Experience and education side by side. Either list can be left out.

import { Container, Eyebrow } from "../details/ui";

function Column({ title, items }) {
  return (
    <div>
      <Eyebrow>{title}</Eyebrow>
      <ol className="mt-5 border-l border-[var(--line)]">
        {items.map((item) => (
          <li key={`${item.period}-${item.title}`} className="relative pb-8 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[4.5px] top-[7px] h-2 w-2 rounded-full bg-[var(--brown)]"
            />
            <p className="text-[12px] tabular-nums text-[var(--brown-soft)]">{item.period}</p>
            <h3 className="font-display mt-1 text-[26px] leading-[1.05] tracking-[-0.02em]">{item.title}</h3>
            {item.place && <p className="mt-1 text-[13px]">{item.place}</p>}
            {item.text && <p className="mt-2 text-[13px] leading-relaxed text-[var(--brown-soft)]">{item.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Timeline({ experience = [], education = [] }) {
  if (!experience.length && !education.length) return null;

  return (
    <section aria-label="Experience and education" className="mt-20">
      <Container>
        <div className="grid gap-12 border-t border-[var(--line)] pt-10 md:grid-cols-2 md:gap-16">
          {experience.length > 0 && <Column title="Experience" items={experience} />}
          {education.length > 0 && <Column title="Education" items={education} />}
        </div>
      </Container>
    </section>
  );
}
