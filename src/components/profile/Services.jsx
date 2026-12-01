// components/about/Services.jsx
// "What I do": numbered columns on the brown block.

import { Container } from "../details/ui";
import { fontPremium } from "@/lib/fonts";

export default function Services({ services = [] }) {
  if (!services.length) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={`${fontPremium.className} scroll-mt-24 mt-20`}
      style={{
        "--cream": "#F6EEDC",
        "--cream-light": "#FBF7EC",
        "--line": "#DED5BF",
        "--brown": "#1E3A2B",
        "--brown-soft": "#3F5448",
      }}
    >
      <Container>
        <div className="overflow-hidden rounded-[6px] bg-[var(--brown)] text-[var(--cream)]">
          <div className="px-6 pt-8 sm:px-10 sm:pt-10">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#F6EEDC]/70">What I do</p>
            <h2
              id="services-title"
              className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.02em]"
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
                <p className="font-display text-[40px] leading-none tracking-[-0.02em] text-[#F6EEDC]/85">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-10 text-[26px] uppercase leading-[1.05] tracking-[-0.01em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#F6EEDC]/80">{service.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
