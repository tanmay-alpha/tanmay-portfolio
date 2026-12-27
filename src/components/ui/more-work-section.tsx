import { LastUpdated } from "@/components/ui/last-updated";

type Project = {
  name: string;
  description: string;
  stack: string;
  github: string;
  live?: string;
};

const PROJECTS: ReadonlyArray<Project> = [
  {
    name: "BlackBox HFT",
    description:
      "Replays order book data and shows what happens to a strategy when its orders arrive late. The demo data is synthetic.",
    stack: "Rust, TypeScript",
    github: "https://github.com/tanmay-alpha/BlackBox-HFT",
    live: "https://blackbox-hft.vercel.app",
  },
  {
    name: "GridStorm",
    description:
      "A what-if simulator for power grids. Switch off a plant or a line and see how much demand can’t be met.",
    stack: "Python, PyPSA, Grid2Op",
    github: "https://github.com/tanmay-alpha/GridStorm",
    live: "https://gridstorm.vercel.app",
  },
  {
    name: "PassagePort",
    description:
      "Search your own PDFs and notes, and get answers that point to the exact page or section. Built on praveenc’s simple-knowledge-base.",
    stack: "Python, PostgreSQL, ONNX",
    github: "https://github.com/tanmay-alpha/PassagePort",
    live: "https://passageport.vercel.app",
  },
  {
    name: "Lumint",
    description:
      "Give it a UPI screenshot, a document or a link and it tells you how fishy it looks. Built at Canara Bank’s SuRaksha hackathon.",
    stack: "Python, FastAPI, Next.js, OpenCV",
    github: "https://github.com/tanmay-alpha/lumint",
    live: "https://lumint-pi.vercel.app",
  },
  {
    name: "FinCalc India",
    description:
      "6 calculators were supposed to be enough. Then I kept finding one more thing that was missing. Now there are 31, from SIPs and EMIs to income tax and options.",
    stack: "Next.js, TypeScript, PostgreSQL",
    github: "https://github.com/tanmay-alpha/fincalc-india",
    live: "https://fincalc-india.vercel.app",
  },
  {
    name: "Code review bot",
    description:
      "Reads your pull requests and comments on bad patterns. It runs on rules. There’s a CodeBERT part too, but it isn’t trained yet.",
    stack: "Java, Spring Boot, Python, Next.js",
    github: "https://github.com/tanmay-alpha/automated-code-review-tool",
  },
  {
    name: "StackTriage",
    description:
      "Give it a messy log file and it groups the repeated errors and shows when each one started.",
    stack: "Python",
    github: "https://github.com/tanmay-alpha/StackTriage",
  },
  {
    name: "FOSSEE workshop booking",
    description:
      "A booking site for workshops, made for the FOSSEE Summer Fellowship at IIT Bombay.",
    stack: "React, Vite, Tailwind",
    github: "https://github.com/tanmay-alpha/fossee-workshop-booking",
    live: "https://fossee-workshop-platform.vercel.app",
  },
  {
    name: "AI image screener",
    description:
      "A desktop app that checks if a photo was made by AI, using a Hugging Face model and the photo’s metadata.",
    stack: "Python, PyTorch, PyQt6",
    github: "https://github.com/tanmay-alpha/AI-Image-Forensic-Screener",
  },
];

export function MoreWorkSection() {
  return (
    <section id="more-work" className="section">
      <div className="shell">
        <div className="flex flex-col gap-x-10 gap-y-2 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="section-heading shrink-0">Also made</h2>
          {/* The late-loading line sits on the inner side, so the GitHub link never moves. */}
          <div className="flex min-w-0 flex-col gap-x-8 lg:flex-row-reverse">
            <a
              href="https://github.com/tanmay-alpha?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link shrink-0 self-start"
            >
              Everything on GitHub
            </a>
            <LastUpdated />
          </div>
        </div>

        <ul className="mt-6 lg:mt-10">
          {PROJECTS.map((project) => (
            <li
              key={project.name}
              className="grid grid-cols-1 gap-x-10 border-t border-border pb-1 pt-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_10rem] lg:py-6"
            >
              <div>
                <h3 className="item-heading">{project.name}</h3>
                <p className="stack-line mt-0.5">{project.stack}</p>
              </div>
              <p className="body-text mt-1.5 lg:mt-0">{project.description}</p>
              <div className="flex gap-x-6 lg:-mt-2 lg:justify-end">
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
