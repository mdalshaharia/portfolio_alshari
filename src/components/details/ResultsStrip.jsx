// components/project/ResultsStrip.jsx
// Big numbers on the brown block: the outcomes a client cares about most.

import { Container } from "./ui";

export default function ResultsStrip({ results = [] }) {
  if (!results.length) return null;

  return (
    <section aria-labelledby="results-title" className="mt-12">
      <Container>
        <div className="rounded-[6px] bg-[var(--brown)] p-6 text-[var(--cream)] sm:p-10">
          <h2 id="results-title" className="text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">
            Results
          </h2>
          <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-10 gap-y-8">
            {results.map((result) => (
              <div key={result.label} className="flex flex-col-reverse border-t border-[rgba(240,238,232,0.2)] pt-4">
                <dt className="mt-3 text-[13px] opacity-70">{result.label}</dt>
                <dd className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-none tracking-[-0.03em]">
                  {result.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}