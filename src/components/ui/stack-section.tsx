const GROUPS = [
  {
    label: "Most days",
    names: "Python, TypeScript, Next.js, FastAPI, PostgreSQL, PyTorch, LangChain, MCP",
    groupClass: "md:col-span-2",
    namesClass:
      "text-[clamp(28px,5vw,56px)] font-semibold leading-[1.15] tracking-[-0.02em] text-text-1",
  },
  {
    label: "Often",
    names: "React, JavaScript, MongoDB, Prisma, Docker, OpenCV, Groq",
    groupClass: "",
    namesClass:
      "text-[clamp(19px,2vw,24px)] font-medium leading-[1.4] text-text-1",
  },
  {
    label: "When I need to",
    names:
      "C++, SQL, Rust, Java, Node.js, Express, Flask, Tailwind, NumPy, pandas, SQLite",
    groupClass: "",
    namesClass: "text-[17px] leading-[1.6] text-text-2",
  },
] as const;

export function StackSection() {
  return (
    <section id="stack" className="section">
      <div className="shell">
        <h2 className="section-heading">What I use</h2>

        <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-2 lg:mt-12 lg:gap-y-12">
          {GROUPS.map((group) => (
            <div key={group.label} className={group.groupClass}>
              <h3 className="text-[15px] font-medium text-text-3">
                {group.label}
              </h3>
              <p className={`mt-2 ${group.namesClass}`}>{group.names}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
