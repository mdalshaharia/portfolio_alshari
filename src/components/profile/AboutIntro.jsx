// components/about/AboutIntro.jsx
import Link from "next/link";
import SafeImage from "../details/SafeImage";
import { Container, Eyebrow } from "../details/ui";
import { siteConfig } from "../../data/siteData";

const btnPrimary =
  "inline-flex items-center gap-2 rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]";
const btnGhost =
  "inline-flex items-center gap-2 rounded-[3px] border border-[var(--line)] px-5 py-2.5 text-[13px] text-[var(--brown)] transition-colors hover:border-[var(--brown)]";

export default function AboutIntro({ about }) {
  const { headline, intro = [], photo, cv } = about;

  return (
    <section className="pt-28 sm:pt-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 className="font-display mt-4 text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] tracking-[-0.04em] text-[var(--brown)]">
              {headline}
            </h2>

            <div className="mt-8 grid max-w-2xl gap-4 text-[16px] leading-[1.75]">
              {intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${siteConfig.email}`} className={btnPrimary}>
                Get in touch
              </a>
              {cv && (
                <a href={cv} download className={btnGhost}>
                  Download CV ↓
                </a>
              )}
              <Link href="/projects" className={btnGhost}>
                See my work
              </Link>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-[6px] border border-[var(--line)] bg-[#c9b596]">
              <SafeImage
                src={photo?.src}
                alt={photo?.alt || `Portrait of ${siteConfig.name}`}
                label={siteConfig.name}
                priority
              />
            </div>
            <figcaption className="mt-3 text-[12px] text-[var(--brown-soft)]">
              {siteConfig.name} · {siteConfig.role}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
