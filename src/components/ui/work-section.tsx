import Link from "next/link";
import {
  CrucibleVisual,
  EvaluatorVisual,
  GatePassVisual,
  MaetVisual,
} from "@/components/ui/project-visuals";

type Project = {
  name: string;
  subtitle: string;
  text: ReadonlyArray<string>;
  stack: string;
  github: string;
  live?: { label: string; href: string };
  caseStudy: string;
};

// Every claim below is taken from the project's own README / repository
// (checked 2026-12-28).
const MAET: Project = {
  name: "MAET",
  subtitle: "Paper trading for Indian stocks",
  text: [
    "My main project. Look up an NSE stock, try a trading idea on old prices, then paper trade it with Indian charges taken out. No real money anywhere.",
    "If the only price it can get is a delayed one, it won\u2019t fill your order.",
  ],
  stack: "TypeScript, React 19, PostgreSQL, Redis",
  github: "https://github.com/tanmay-alpha/MAET",
  live: { label: "Open the app", href: "https://maet-pi.vercel.app" },
  caseStudy: "/work/maet",
};

const GATEPASS: Project = {
  name: "GatePass",
  subtitle: "QR tickets for events",
  text: [
    "Scan a pass and the phone goes green. Scan it again at another gate and it goes orange. My tests race 100 scanners against one pass, and only one gets in.",
    "Built on top of CompleteTech\u2019s open source QR toolkit.",
  ],
  stack: "TypeScript, React, Express, SQLite",
  github: "https://github.com/tanmay-alpha/GatePass",
  live: { label: "Try the demo", href: "https://gatepass-sandy.vercel.app" },
  caseStudy: "/work/gatepass",
};

const CRUCIBLE: Project = {
  name: "Crucible",
  subtitle: "An AI model runner, written from scratch",
  text: [
    "I wanted to know what happens between a model file and a prediction, so I wrote an engine that does it in C++, file parser and all.",
    "It\u2019s still 4 to 7 times slower than ONNX Runtime on one thread.",
  ],
  stack: "C++17, Rust, WebAssembly, FastAPI",
  github: "https://github.com/tanmay-alpha/onnx-inference-engine",
  live: { label: "Try it in your browser", href: "https://crucible-ivory-three.vercel.app/fraud" },
  caseStudy: "/work/crucible",
};

const FLIGHT: Project = {
  name: "Flight Agent Evaluator",
  subtitle: "Tests for AI agents that can book flights",
  text: [
    "It gives an agent a fake airline to work with, then checks every step it took. Reading only the final message would miss runs like this one.",
    "It works offline, and the same run always gives the same report.",
  ],
  stack: "Python, Pydantic, pytest",
  github: "https://github.com/tanmay-alpha/Flight-Agent-Evaluator",
  caseStudy: "/work/flight-agent-evaluator",
};

export function WorkSection() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <h2 className="section-heading">Things I&rsquo;ve made</h2>
        <p className="body-text mt-4">
          The first three are live. MAET and GatePass run on free servers that
          go to sleep, so give them a minute to wake up.
        </p>

        <div className="mt-10 grid gap-x-8 gap-y-16 md:mt-14 md:grid-cols-2 md:gap-y-24">
          <article className="reveal md:col-span-2">
            <MaetVisual />
            <div className="mt-7 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
              <ProjectTitle project={MAET} />
              <ProjectBody project={MAET} />
            </div>
          </article>

          <article className="reveal min-w-0">
            <GatePassVisual />
            <div className="mt-7">
              <ProjectTitle project={GATEPASS} />
              <ProjectBody project={GATEPASS} />
            </div>
          </article>

          <article className="reveal min-w-0">
            <CrucibleVisual />
            <div className="mt-7">
              <ProjectTitle project={CRUCIBLE} />
              <ProjectBody project={CRUCIBLE} />
            </div>
          </article>

          <article className="reveal grid items-center gap-7 md:col-span-2 lg:grid-cols-[7fr_5fr] lg:gap-14">
            <EvaluatorVisual />
            <div>
              <ProjectTitle project={FLIGHT} />
              <ProjectBody project={FLIGHT} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectTitle({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] [font-stretch:112%] sm:text-[36px]">
        {project.name}
      </h3>
      <p className="mt-1.5 text-[17px] font-medium text-text-1">
        {project.subtitle}
      </p>
    </div>
  );
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <div className="mt-4 lg:first:mt-0">
      {project.text.map((paragraph) => (
        <p key={paragraph} className="body-text mb-3">
          {paragraph}
        </p>
      ))}
      <p className="stack-line">{project.stack}</p>
      <div className="mt-2 flex flex-wrap gap-x-6">
        {project.live && (
          <a
            href={project.live.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {project.live.label}
            <span className="sr-only"> ({project.name})</span>
          </a>
        )}
        <Link href={project.caseStudy} className="text-link">
          How it works<span className="sr-only"> ({project.name})</span>
        </Link>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Source<span className="sr-only"> ({project.name})</span>
        </a>
      </div>
    </div>
  );
}
