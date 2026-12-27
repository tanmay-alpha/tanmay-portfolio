import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/ui/footer";
import type { CaseStudy } from "./data";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const singleShot = study.shots.length === 1;
  return (
    <>
      <main id="top" className="pb-20 pt-24 md:pb-28 md:pt-28">
        <article className="shell">
          <Link href="/#work" className="text-link">
            Back to selected work
          </Link>

          <header className="mt-6">
            <h1 className="section-heading max-w-[24ch]">{study.title}</h1>
            <p className="body-text mt-6 text-[18px]">{study.lede}</p>
            <p className="stack-line mt-5">{study.stack.join(", ")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={study.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Open live demo
              </a>
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Source on GitHub
              </a>
            </div>
          </header>

          <div className={`mt-12 grid gap-8 ${singleShot ? "" : "md:grid-cols-2"}`}>
            {study.shots.map((shot, i) => (
              <figure key={shot.src} className="min-w-0">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1200}
                  height={750}
                  priority={i === 0}
                  sizes={
                    singleShot
                      ? "(min-width: 1200px) 1152px, 100vw"
                      : "(min-width: 768px) 560px, 100vw"
                  }
                  className="visual h-auto w-full"
                />
                <figcaption className="mt-3 max-w-[75ch] text-[14px] leading-[1.6] text-text-3">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {study.sections.map((section) => (
            <section
              key={section.heading}
              className="mt-14 grid gap-x-10 gap-y-5 border-t border-border pt-10 md:grid-cols-[4fr_8fr]"
            >
              <h2 className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em]">
                {section.heading}
              </h2>
              <div className="min-w-0">
                {section.paragraphs?.map((p) => (
                  <p key={p} className="body-text mb-4">
                    {p}
                  </p>
                ))}
                {section.points && (
                  <ul className="flex list-disc flex-col gap-4 pl-5 marker:text-text-3">
                    {section.points.map((point) => (
                      <li key={point} className="body-text">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <p className="mt-14 border-t border-border pt-6 text-[14px] leading-[1.7] text-text-3">
            {study.sources}
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
