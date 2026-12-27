import type { ReactNode } from "react";

type Experience = {
  company: string;
  role?: string;
  dates?: string;
  body: ReactNode;
};

const EXPERIENCE: ReadonlyArray<Experience> = [
  {
    company: "TradeVed Fintech Labs",
    role: "Quantitative Research Intern",
    dates: "Jun 2026 – Jul 2026",
    body: "Worked on their stock screener: the filters, the data checks and the UI. Also backtested strategies on old NSE data in Python.",
  },
  {
    company: "Dynamic Bubble",
    role: "Web Developer Intern (remote)",
    dates: "May 2026 – Present",
    body: (
      <>
        Built their website from scratch in React, Node.js and MongoDB, and I
        still look after it.{" "}
        {/* Inline padding grows the tap area without changing line height. */}
        <a
          href="https://dynamicbubble.agency"
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 font-medium text-text-1 underline decoration-border-strong decoration-1 underline-offset-[5px] transition-colors hover:text-accent hover:decoration-current"
        >
          dynamicbubble.agency
        </a>
      </>
    ),
  },
  {
    company: "Shipd by Datacurve",
    role: "AI training data contributor",
    dates: "May 2026 – Present",
    body: "Wrote 10+ coding problems that go into training AI models. They’re confidential, so I can’t show them.",
  },
  {
    company: "Other paid AI work",
    body: "I also take contract tasks through Outlier, Turing, Meera and DataAnnotation, checking AI output and data quality. I’m a contractor there, not an employee.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="section-heading">Work so far</h2>
          <a href="/resume.pdf" className="text-link">
            Resume (PDF)
          </a>
        </div>

        <ol className="mt-6 lg:mt-10">
          {EXPERIENCE.map((entry) => (
            <li
              key={entry.company}
              className="grid grid-cols-1 gap-x-10 gap-y-3 border-t border-border py-6 last:pb-0 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-8"
            >
              <div>
                <h3 className="item-heading">{entry.company}</h3>
                {entry.role && (
                  <p className="mt-1 text-[15px] text-text-1">{entry.role}</p>
                )}
                {entry.dates && (
                  <p className="mt-1 text-[14px] tabular-nums text-text-3">
                    {entry.dates}
                  </p>
                )}
              </div>
              <p className="body-text">{entry.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
