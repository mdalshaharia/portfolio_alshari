// components/about/Skills.jsx
import { Chip, Container, SectionTitle } from "../details/ui";

export default function Skills({ skills = [] }) {
  if (!skills.length) return null;

  return (
    <section aria-labelledby="skills-title" className="mt-20">
      <Container>
        <SectionTitle id="skills-title" eyebrow="Skills">
          Tools I work with
        </SectionTitle>

        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.label} className="border-t border-[var(--line)] pt-4">
              <h3 className="text-[12px] text-[var(--brown-soft)]">{group.label}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
