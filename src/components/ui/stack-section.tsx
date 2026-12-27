const LEVELS = ["Primary", "Working", "Familiar"] as const;

type Row = { area: string; levels: readonly [string, string, string] };

const ROWS: ReadonlyArray<Row> = [
  { area: "Languages", levels: ["Python, TypeScript", "JavaScript", "C++, SQL"] },
  { area: "AI and ML", levels: ["PyTorch, LangChain, MCP", "Groq, OpenCV", "OCR"] },
  { area: "Frameworks", levels: ["Next.js, FastAPI", "React", "Flask, Tailwind"] },
  { area: "Backend", levels: ["PostgreSQL", "MongoDB, Prisma", "Node.js, Express"] },
  { area: "Data", levels: ["", "", "NumPy, pandas, SQLite"] },
  { area: "Tools", levels: ["", "Docker", "Git, GitHub, Vercel, Postman"] },
];

export function StackSection() {
  return (
    <section id="stack" className="section">
      <div className="shell">
        <h2 className="section-heading">What I work with</h2>

        <table className="mt-10 block w-full text-left text-[16px] md:table md:table-fixed">
          <thead className="sr-only text-[14px] text-text-3 md:not-sr-only md:table-header-group">
            <tr>
              <th scope="col" className="pb-3 font-medium">Area</th>
              {LEVELS.map((level) => (
                <th key={level} scope="col" className="pb-3 font-medium">
                  {level}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {ROWS.map((row) => (
              <tr
                key={row.area}
                className="block border-t border-border py-4 md:table-row md:py-0"
              >
                <th
                  scope="row"
                  className="block pb-1 font-semibold text-text-1 md:table-cell md:py-4 md:pr-6"
                >
                  {row.area}
                </th>
                {LEVELS.map((level, i) => {
                  const names = row.levels[i];
                  return (
                    <td
                      key={level}
                      className={`${names ? "grid" : "hidden"} grid-cols-[90px_1fr] md:table-cell md:py-4 md:pr-6 ${
                        i === 0 ? "text-text-1" : "text-text-2"
                      }`}
                    >
                      <span aria-hidden className="text-text-3 md:hidden">
                        {level}
                      </span>
                      {names}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
