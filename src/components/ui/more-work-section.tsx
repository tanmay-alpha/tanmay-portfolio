type Project = {
  name: string;
  oneLiner: string;
  stack: ReadonlyArray<string>;
  github: string;
  live?: string;
};

const PROJECTS: ReadonlyArray<Project> = [
  {
    name: "Automated Code Review Tool",
    oneLiner:
      "Self-hostable, rule-based PR reviewer with a dashboard, GitHub Action and VS Code extension. The optional CodeBERT pipeline ships without a trained checkpoint.",
    stack: ["Java 21", "Spring Boot", "Python", "Next.js", "PostgreSQL"],
    github: "https://github.com/tanmay-alpha/automated-code-review-tool",
  },
  {
    name: "RegimeShift",
    oneLiner:
      "Offline research lab testing whether regime models improve risk control after costs. Reproducible CLI and negative controls included.",
    stack: ["Python", "pandas", "HMM", "Streamlit"],
    github: "https://github.com/tanmay-alpha/RegimeShift",
  },
  {
    name: "Lumint",
    oneLiner:
      "Fraud detection across documents, URLs and UPI in one pipeline. Built at the Canara Bank SuRaksha Hackathon 2.0.",
    stack: ["Python", "FastAPI", "Next.js", "OCR", "OpenCV"],
    github: "https://github.com/tanmay-alpha/lumint",
  },
  {
    name: "FinCalc India",
    oneLiner:
      "Financial calculators for Indian users, including SIP, EMI, FD, PPF and tax regime comparison.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    github: "https://github.com/tanmay-alpha/fincalc-india",
    live: "https://fincalc-india.vercel.app",
  },
  {
    name: "FOSSEE Workshop Booking",
    oneLiner:
      "Workshop booking platform for the FOSSEE Summer Fellowship at IIT Bombay, 2026.",
    stack: ["React", "Vite", "Tailwind", "React Router"],
    github: "https://github.com/tanmay-alpha/fossee-workshop-booking",
    live: "https://fossee-workshop-platform.vercel.app",
  },
  {
    name: "AI Image Forensic Screener",
    oneLiner:
      "Desktop deepfake detector combining ML, EXIF and C2PA provenance in one pipeline.",
    stack: ["Python", "PyTorch", "OpenCV", "PyQt6", "C2PA"],
    github: "https://github.com/tanmay-alpha/AI-Image-Forensic-Screener",
  },
];

export function MoreWorkSection() {
  return (
    <section id="more-work" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="section-heading">More projects</h2>
          <a
            href="https://github.com/tanmay-alpha?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            All repositories on GitHub
          </a>
        </div>

        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <li
              key={project.name}
              className="flex flex-col border-t border-border pb-6 pt-6"
            >
              <h3 className="item-heading">{project.name}</h3>
              <p className="body-text mt-2 text-[15px]">{project.oneLiner}</p>
              <p className="stack-line mt-3">{project.stack.join(", ")}</p>
              <div className="mt-auto flex gap-x-6 pt-1">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Live app<span className="sr-only"> of {project.name}</span>
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Source<span className="sr-only"> of {project.name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
