import { LookAheadDemo } from "@/components/ui/look-ahead-demo";

// Net Sharpe from RegimeShift's results/submission/performance_summary.csv.
const SHARPE = [
  { name: "Equal weight", value: 1.179, label: "1.18", mine: false },
  { name: "RegimeShift (mine)", value: 0.815, label: "0.82", mine: true },
  { name: "60/40", value: 0.755, label: "0.76", mine: false },
] as const;
const MAX_SHARPE = 1.179;

export function MarketsSection() {
  return (
    <>
      <section
        id="markets"
        className="band py-[clamp(64px,9vw,112px)]"
      >
        <div className="shell grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="section-heading">How to fake a good backtest</h2>
            <p className="body-text mt-5">
              Buy at the morning price using a signal you only get at the
              close. It&rsquo;s an easy mistake to make in code, and the profit
              looks great. Flip the switch to see it shrink.
            </p>
          </div>
          <LookAheadDemo />
        </div>
      </section>

      <section id="regimeshift" className="section border-t-0">
        <div className="shell grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <figure className="order-last lg:order-first">
            <ul className="space-y-5">
              {SHARPE.map((row) => (
                <li key={row.name}>
                  <p className="flex justify-between text-[16px] font-medium text-text-1">
                    <span>{row.name}</span>
                    <span>{row.label}</span>
                  </p>
                  <div className="mt-2 h-9 rounded-md bg-surface sm:h-12">
                    <div
                      className={`h-full rounded-md ${row.mine ? "bg-marker" : "bg-accent"}`}
                      style={{ width: `${(row.value / MAX_SHARPE) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <figcaption className="mt-5 text-[14px] text-text-3">
              Sharpe ratio after costs, 2010 to 2026. Higher is better.
            </figcaption>
          </figure>
          <div>
            <h2 className="section-heading">Five months, one losing strategy</h2>
            <p className="body-text mt-5">
              RegimeShift reads the market&rsquo;s mood with a Hidden Markov
              Model and decides how to bet on Nifty, gold and cash. It worked
              exactly as designed. Over 3,900 days, just splitting the money
              equally still scored higher.
            </p>
            <p className="body-text mt-3">
              The gap is too small to prove which one is better, but I
              can&rsquo;t say mine won. I&rsquo;m sharing the losing version
              anyway.
            </p>
            <p className="mt-6 max-w-[30ch] text-[21px] font-semibold leading-[1.35] tracking-[-0.015em] text-text-1">
              A number you haven&rsquo;t tried to break isn&rsquo;t a result.
              It&rsquo;s a guess with good formatting.
            </p>
            <a
              href="https://github.com/tanmay-alpha/RegimeShift"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-2"
            >
              Read the results
            </a>
            <p className="mt-3 text-[14px] text-text-3">
              None of this is investment advice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
