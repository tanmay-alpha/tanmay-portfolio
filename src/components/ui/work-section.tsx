import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DoubleScanVisual, TrajectoryVisual } from "@/components/ui/project-visuals";

type Project = {
  name: string;
  subtitle: string;
  built: string;
  decision: string;
  stack: ReadonlyArray<string>;
  github: string;
  live?: { label: string; href: string };
  caseStudy?: string;
};

// Every claim below is taken from the project's own README / repository
// (checked 2026-11-10). Nothing here is a benchmark or user count.
const MAET: Project = {
  name: "MAET",
  subtitle: "Market analytics and paper trading for NSE and BSE",
  built:
    "A stock screener, charting, a strategy lab with walk-forward backtests, and a paper-trading engine with OCO brackets and Indian equity charges.",
  decision:
    "Paper fills require a fresh live quote, and backtests fill at the next bar's open to avoid look-ahead. The docs state what is and isn't guaranteed.",
  stack: ["TypeScript", "React 19", "PostgreSQL", "Drizzle", "BigQuery", "SSE"],
  github: "https://github.com/tanmay-alpha/MAET",
  live: { label: "Live app", href: "https://maet-pi.vercel.app" },
  caseStudy: "/work/maet",
};

const GATEPASS: Project = {
  name: "GatePass",
  subtitle: "Event admission with single-use QR passes",
  built:
    "An organizer dashboard, per-event roles, gates and rules, camera scanning, an audit log and CSV exports. Built on CompleteTech-LLC/qr-code-toolkit.",
  decision:
    "Admission is one database transaction backed by constraints. If the server doesn't answer, the scanner says “not verified” instead of guessing.",
  stack: ["TypeScript", "Node", "SQLite", "ZXing WASM", "Docker"],
  github: "https://github.com/tanmay-alpha/GatePass",
  live: { label: "Live demo", href: "https://gatepass-sandy.vercel.app" },
  caseStudy: "/work/gatepass",
};

const CRUCIBLE: Project = {
  name: "Crucible",
  subtitle: "An ONNX inference engine from scratch",
  built:
    "A C++17 engine with its own protobuf parser and 20 operators, a FastAPI service, a Rust CLI, and a WebAssembly runtime that scores fraud in the browser.",
  decision:
    "Unsupported operators fail with an error naming the node. Output is checked against ONNX Runtime, which is still several times faster.",
  stack: ["C++17", "Rust", "WebAssembly", "FastAPI", "pybind11"],
  github: "https://github.com/tanmay-alpha/onnx-inference-engine",
  live: { label: "Browser demo", href: "https://crucible-ivory-three.vercel.app" },
  caseStudy: "/work/crucible",
};

const FLIGHT: Project = {
  name: "Flight Agent Evaluator",
  subtitle: "Reliability and safety tests for tool-using AI agents",
  built:
    "A simulated airline back end plus an evaluator that scores the whole trajectory: tools, arguments, order, side effects, and whether the answer matches what happened.",
  decision:
    "Everything runs offline, and the same inputs produce byte-identical reports. The evaluator's own accuracy is measured against labelled traces.",
  stack: ["Python", "Pydantic", "pytest", "uv"],
  github: "https://github.com/tanmay-alpha/Flight-Agent-Evaluator",
};

export function WorkSection() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <h2 className="section-heading">Four things I&rsquo;d show you first</h2>
        <p className="body-text mt-4">
          Chosen for engineering substance. Each README says what works and
          what doesn&apos;t.
        </p>

        <div className="mt-12 grid gap-x-10 gap-y-20 md:mt-16 md:grid-cols-2 md:gap-y-24">
          <WideProject
            project={MAET}
            visual={
              <Screenshot
                src="/screenshots/maet-home.webp"
                alt="MAET landing page with an NSE market watch table and index tiles."
                sizes="(min-width: 1200px) 680px, (min-width: 1024px) 58vw, 100vw"
              />
            }
          />

          <article className="reveal flex flex-col gap-7">
            <div className="md:min-h-[340px] lg:aspect-[8/5] lg:min-h-0">
              <DoubleScanVisual />
            </div>
            <ProjectText project={GATEPASS} />
          </article>

          <article className="reveal flex flex-col gap-7">
            <div className="md:min-h-[340px] lg:aspect-[8/5] lg:min-h-0">
              <Screenshot
                src="/screenshots/crucible-fraud-demo.webp"
                alt="Crucible fraud demo scoring a drained-account transfer at 99.8% fraud probability, entirely in the browser."
                sizes="(min-width: 1200px) 560px, (min-width: 768px) 46vw, 100vw"
              />
            </div>
            <ProjectText project={CRUCIBLE} />
          </article>

          <WideProject project={FLIGHT} visual={<TrajectoryVisual />} />
        </div>
      </div>
    </section>
  );
}

function WideProject({ project, visual }: { project: Project; visual: ReactNode }) {
  return (
    <article className="reveal grid items-center gap-7 md:col-span-2 lg:grid-cols-[7fr_5fr] lg:gap-14">
      {visual}
      <ProjectText project={project} />
    </article>
  );
}

function Screenshot({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <div className="visual h-full">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={750}
        sizes={sizes}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

function ProjectText({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em]">
        {project.name}
      </h3>
      <p className="mt-1.5 text-[16px] text-text-1">{project.subtitle}</p>
      <p className="body-text mt-4">{project.built}</p>
      <p className="body-text mt-3">{project.decision}</p>
      <p className="stack-line mt-4">{project.stack.join(", ")}</p>
      <div className="mt-2 flex flex-wrap gap-x-6">
        {project.caseStudy && (
          <Link href={project.caseStudy} className="text-link">
            Case study<span className="sr-only"> for {project.name}</span>
          </Link>
        )}
        {project.live && (
          <a
            href={project.live.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {project.live.label}
            <span className="sr-only"> of {project.name}</span>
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
    </div>
  );
}
