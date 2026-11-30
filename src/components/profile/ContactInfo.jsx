// components/profile/ContactInfo.jsx
// Contact details shown inside the navbar profile panel.

import { Container, Eyebrow } from "../details/ui";
import { siteConfig, socialLinks } from "../../data/siteData";

const telHref = (phone) => `tel:${String(phone).replace(/[^\d+]/g, "")}`;

export default function ContactInfo() {
  const items = [
    { label: "Mobile", value: siteConfig.phone, href: telHref(siteConfig.phone) },
    { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "Location", value: siteConfig.location },
    { label: "Availability", value: siteConfig.availability },
  ].filter((item) => item.value);

  return (
    <section aria-labelledby="contact-info-title" className="mt-20 pb-20">
      <Container>
        <div className="border-t border-[var(--line)] pt-10">
          <Eyebrow>Get in touch</Eyebrow>
          <h2
            id="contact-info-title"
            className="font-display mt-2 max-w-2xl text-[clamp(1.9rem,3.5vw,2.75rem)] leading-none tracking-[-0.03em]"
          >
            Let&apos;s talk about your project.
          </h2>

          <dl className="mt-10 grid gap-x-8 gap-y-6 border-y border-[var(--line)] py-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">{label}</dt>
                <dd className="mt-1.5 text-[14px]">
                  {href ? (
                    <a
                      href={href}
                      className="border-b border-transparent transition-colors hover:border-[var(--brown)]"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {socialLinks.length > 0 && (
            <div className="mt-8">
              <Eyebrow>Elsewhere</Eyebrow>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-[var(--line)] pb-0.5 text-[13px] transition-colors hover:border-[var(--brown)]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
