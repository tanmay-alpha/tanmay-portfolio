type Experience = {
  company: string;
  role: string;
  dates: string;
  bullets: ReadonlyArray<string>;
};

const EXPERIENCE: ReadonlyArray<Experience> = [
  {
    company: "TradeVed Fintech Labs",
    role: "Quantitative Research Intern (remote)",
    dates: "Jun 2026 – Jul 2026",
    bullets: [
      "Worked on the stock screener's filter logic, data validation and UI workflows.",
      "Backtested systematic strategies on historical NSE data in Python and Pandas.",
    ],
  },
  {
    company: "Dynamic Bubble",
    role: "Web Developer Intern (remote)",
    dates: "May 2026 – Present",
    bullets: [
      "Built and deployed the company's website (dynamicbubble.agency) from scratch with React, Node.js and MongoDB.",
      "Keep shipping features, UI improvements and performance work on the live site.",
    ],
  },
  {
    company: "Shipd by Datacurve",
    role: "AI training data contributor",
    dates: "May 2026 – Present",
    bullets: [
      "Designed 10+ coding challenges for Shipd's AI training pipeline (details confidential).",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="section-heading">Where I&rsquo;ve worked</h2>
          <a href="/resume.pdf" className="text-link">
            Full resume (PDF)
          </a>
        </div>

        <ol className="mt-10">
          {EXPERIENCE.map((entry) => (
            <li
              key={entry.company}
              className="grid gap-x-10 gap-y-3 border-t border-border py-8 md:grid-cols-[5fr_7fr]"
            >
              <div>
                <h3 className="item-heading">{entry.company}</h3>
                <p className="mt-1 text-[15px] text-text-1">{entry.role}</p>
                <p className="mt-1 text-[14px] tabular-nums text-text-3">
                  {entry.dates}
                </p>
              </div>
              <ul className="space-y-2">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="body-text">
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="grid gap-x-10 gap-y-3 border-t border-border pt-8 md:grid-cols-[5fr_7fr]">
            <h3 className="item-heading">Independent contributions</h3>
            <p className="body-text">
              I also take paid AI-evaluation and data-quality assignments
              through Shipd, Outlier, Turing, Meera and DataAnnotation. These
              are contractor tasks, not employment with those platforms, and
              the client work is confidential.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
