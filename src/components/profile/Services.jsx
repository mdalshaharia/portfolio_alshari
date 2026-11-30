// components/about/Services.jsx
// "What I do": numbered columns on the brown block.

import { Container } from "../details/ui";

export default function Services({ services = [] }) {
  if (!services.length) return null;

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 mt-20">
      <Container>
        <div className="overflow-hidden rounded-[6px] bg-[var(--brown)] text-[var(--cream)]">
          <div className="px-6 pt-8 sm:px-10 sm:pt-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">What I do</p>
            <h2
              id="services-title"
              className="font-display mt-3 max-w-xl text-[clamp(2rem,4vw,3.25rem)] leading-[1] tracking-[-0.03em]"
            >
              Designing and building websites with clarity, rhythm and care.
            </h2>
          </div>

          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <li
                key={service.title}
                className="border-t border-[rgba(240,238,232,0.18)] p-6 sm:p-8 lg:border-l lg:first:border-l-0 sm:[&:nth-child(even)]:border-l lg:[&:nth-child(odd)]:border-l"
              >
                <p className="font-display text-[44px] leading-none tracking-[-0.03em] opacity-60">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-10 text-[24px] uppercase leading-[1.05] tracking-[0.01em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed opacity-75">{service.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
