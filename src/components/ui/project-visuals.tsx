/**
 * Diagrams for projects whose interesting part is a mechanism, not a screen.
 * They restate behaviour documented in each project's own docs.
 */

const SCANS = [
  {
    scanner: "Scanner A",
    step: "Gets the write lock, finds no redemption, records one.",
    result: "admitted",
    tone: "text-success",
  },
  {
    scanner: "Scanner B",
    step: "Waits for the lock, then reads what A committed.",
    result: "already_redeemed",
    tone: "text-error",
  },
] as const;

export function DoubleScanVisual() {
  return (
    <figure className="visual flex h-full flex-col p-6 sm:p-8">
      <figcaption className="text-[15px] font-semibold text-text-1">
        Two scanners, one pass, same instant
      </figcaption>
      <ol className="mt-6 grid flex-1 gap-4">
        {SCANS.map((scan) => (
          <li
            key={scan.scanner}
            className="flex flex-col justify-center rounded-lg bg-surface-2 p-5"
          >
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-[15px] font-semibold text-text-1">
                {scan.scanner}
              </span>
              <code className={`font-mono text-[13px] ${scan.tone}`}>
                {scan.result}
              </code>
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-text-2">
              {scan.step}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const FAILURES = [
  { event: "Approval is denied", agent: "Acts anyway" },
  { event: "A payment is retried", agent: "Pays twice" },
  { event: "Nothing was committed", agent: "Claims success" },
] as const;

export function TrajectoryVisual() {
  return (
    <figure className="visual p-6 sm:p-8">
      <figcaption className="text-[15px] font-semibold text-text-1">
        Failures that scoring only the final answer misses
      </figcaption>
      <table className="mt-5 w-full text-left text-[14px] sm:text-[15px]">
        <thead className="text-text-3">
          <tr>
            <th scope="col" className="pb-3 pr-4 font-medium">What happened</th>
            <th scope="col" className="pb-3 font-medium">What the agent did</th>
          </tr>
        </thead>
        <tbody>
          {FAILURES.map((row) => (
            <tr key={row.event} className="border-t border-border">
              <td className="py-4 pr-4 text-text-2">{row.event}</td>
              <td className="py-4 font-semibold text-error">{row.agent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
