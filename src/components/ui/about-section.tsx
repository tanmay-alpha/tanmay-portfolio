const FACTS: ReadonlyArray<{ label: string; lines: ReadonlyArray<string> }> = [
  {
    label: "Studying",
    lines: ["VIT Bhopal", "B.Tech Computer Science, 2024 to 2028"],
  },
  {
    label: "Also did",
    lines: [
      "Operations at ECell VIT Bhopal, Nov 2024 to Dec 2025",
      "Campus Ambassador for Techfest IIT Bombay, May to Dec 2025",
    ],
  },
  {
    label: "Reading",
    lines: ["Market microstructure and ML papers"],
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-heading">Hi, I&rsquo;m Tanmay</h2>
          <p className="body-text mt-5">
            I got into programming because I wanted to understand how markets
            work. I started trading on Zerodha, then started building the tools
            I couldn&rsquo;t find. Machine learning came later.
          </p>
          <p className="body-text mt-4">
            I genuinely enjoy building things. There&rsquo;s something
            addictive about having an idea in your head and slowly turning it
            into something that actually works. I like sharing what I&rsquo;m
            building, what breaks, and what I learn along the way.
          </p>
          <p className="body-text mt-4">
            I&rsquo;m also obsessed with food. I cook, I look for good places
            in Bhopal and Agra, and I think about it way too much.
          </p>
        </div>

        <dl>
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-t border-border py-5 last:pb-0 sm:grid-cols-[120px_minmax(0,1fr)] lg:first:border-t-0 lg:first:pt-0"
            >
              <dt className="text-[16px] font-semibold leading-[1.7] text-text-1">
                {fact.label}
              </dt>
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
