// components/about/FactsBar.jsx
import { Container } from "../details/ui";

export default function FactsBar({ facts = [] }) {
  if (!facts.length) return null;

  return (
    <Container className="mt-14">
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-8 gap-y-6 border-y border-[var(--line)] py-6">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">{label}</dt>
            <dd className="mt-1.5 text-[14px]">{value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
