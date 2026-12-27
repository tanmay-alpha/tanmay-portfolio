import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/ui/footer";
import { getNextCaseStudy, type CaseStudy } from "./data";

function headingId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const singleShot = study.shots.length === 1;
  const next = getNextCaseStudy(study.slug);
  return (
    <>
      <main id="top" className="pb-20 pt-24 md:pb-28 md:pt-28">
        <article className="shell">
          <Link href="/#work" className="text-link">
            Back to selected work
          </Link>

          <header className="mt-6">
            <h1 className="section-heading max-w-[24ch] break-words">{study.title}</h1>
            <p className="body-text mt-6 text-[17px] md:text-[18px]">{study.lede}</p>
            <p className="stack-line mt-5 max-w-[65ch]">{study.stack.join(", ")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {study.live && (
                <a
                  href={study.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open live demo
                </a>
              )}
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className={study.live ? "btn-secondary" : "btn-primary"}
              >
                Source on GitHub
              </a>
            </div>
          </header>

          {study.shots.length > 0 && (
            <div
              className={`mt-12 grid gap-10 md:mt-16 md:gap-8 ${singleShot ? "" : "md:grid-cols-2"}`}
            >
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
          )}

          <div className="mt-16 md:mt-20 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-16">
            <div className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-24 border-t border-border pt-7">
                <ul>
                  {study.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${headingId(section.heading)}`} className="nav-link">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="min-w-0">
              {study.sections.map((section) => (
                <section
                  key={section.heading}
                  id={headingId(section.heading)}
                  className="border-t border-border pb-16 pt-9 last:pb-0 md:pb-20 md:pt-10"
                >
                  <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[30px]">
                    {section.heading}
                  </h2>
                  <div className="mt-6 flex flex-col gap-5">
                    {section.paragraphs?.map((p) => (
                      <p key={p} className="body-text break-words">
                        {p}
                      </p>
                    ))}
                    {section.points && (
                      <ul className="flex list-disc flex-col gap-5 pl-5 marker:text-text-3">
                        {section.points.map((point) => (
                          <li key={point} className="body-text break-words">
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}

              <p className="mt-16 max-w-[75ch] break-words border-t border-border pt-6 text-[14px] leading-[1.7] text-text-3">
                {study.sources}
              </p>
            </div>
          </div>
        </article>

        {next && (
          <nav aria-label="Next case study" className="shell mt-16 md:mt-24">
            <Link
              href={`/work/${next.slug}`}
              className="group block border-t border-border-strong pt-8"
            >
              <span className="text-[15px] text-text-3">Next case study</span>
              <span className="section-heading mt-3 block max-w-[24ch] break-words transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
