import { LookAheadDemo } from "@/components/ui/look-ahead-demo";

export function MarketsSection() {
  return (
    <section id="markets" className="section">
      <div className="shell grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="section-heading">
            Same strategy, same prices, different answer
          </h2>
          <p className="body-text mt-5">
            A backtest that fills one bar too early looks brilliant and means
            nothing. MAET evaluates rules on one bar and fills at the next
            bar&apos;s open.
          </p>
          <p className="body-text mt-4">
            I hold my own results to that too.{" "}
            <a
              href="https://github.com/tanmay-alpha/RegimeShift"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-1 underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
            >
              RegimeShift
            </a>{" "}
            found that its HMM did not reliably beat an equal-weight portfolio,
            and the write-up says so.
          </p>
          <p className="mt-6 text-[14px] text-text-3">
            Research and tooling, not investment advice.
          </p>
        </div>
        <LookAheadDemo />
      </div>
    </section>
  );
}
