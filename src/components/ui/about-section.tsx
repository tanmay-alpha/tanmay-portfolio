const FACTS: ReadonlyArray<{ label: string; lines: ReadonlyArray<string> }> = [
  {
    label: "Education",
    lines: ["VIT Bhopal", "B.Tech Computer Science & Engineering, 2024 – 2028"],
  },
  {
    label: "Coursework",
    lines: [
      "Data structures and algorithms, OOP, operating systems, networks, databases, linear algebra, probability and statistics, machine learning",
    ],
  },
  {
    label: "Activities",
    lines: [
      "ECell VIT Bhopal, Operations (Nov 2024 – Dec 2025)",
      "Techfest IIT Bombay, Campus Ambassador (May 2025 – Dec 2025)",
    ],
  },
  {
    label: "Now",
    lines: [
      "Building MAET, GatePass and ML evaluation tooling",
      "Reading about market microstructure and ML",
      "Eating the best food I can find in Bhopal and Agra",
    ],
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="section-heading">About me</h2>
          <p className="body-text mt-5">
            I got into programming because I wanted to understand how markets
            work. That led to trading on Zerodha, then to building tools I
            couldn&apos;t find, then to machine learning because the questions
            kept getting harder.
          </p>
          <p className="body-text mt-4">
            Outside of code I&apos;m obsessed with food: cooking it, finding it
            in new cities, thinking about it too much. I travel when I can.
          </p>
        </div>

        <dl>
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="grid gap-x-8 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-[120px_1fr]"
            >
              <dt className="text-[16px] font-semibold text-text-1">{fact.label}</dt>
              {fact.lines.map((line) => (
                <dd key={line} className="body-text sm:col-start-2">
                  {line}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
