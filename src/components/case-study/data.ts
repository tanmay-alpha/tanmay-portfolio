export type Shot = {
  src: string;
  alt: string;
  caption: string;
};

export type Section = {
  heading: string;
  /** Plain paragraphs, rendered first. */
  paragraphs?: ReadonlyArray<string>;
  /** Bulleted points, rendered after the paragraphs. */
  points?: ReadonlyArray<string>;
};

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  /** Omitted when the project has no hosted demo. */
  live?: string;
  github: string;
  stack: ReadonlyArray<string>;
  /** May be empty. */
  shots: ReadonlyArray<Shot>;
  sections: ReadonlyArray<Section>;
  sources: string;
};

// Every statement below comes from the project's own docs (cited in
// `sources`), read on 28 Dec 2026, or from the screenshots themselves. Test
// counts and timings are the figures those docs record; they were not re-run.
// No user counts and no "production-ready" claims.
export const CASE_STUDIES: ReadonlyArray<CaseStudy> = [
  {
    slug: "maet",
    name: "MAET",
    title: "MAET: paper trading for Indian stocks",
    description:
      "Case study of MAET, a research and paper-trading terminal for Indian equities: how it decides whether a fill or a backtest result can be believed, and where it still falls short.",
    lede: "A research terminal for NSE and BSE equities with a screener, charts, a strategy lab and a paper-trading account. Most of the work went into deciding when a simulated fill or a backtest result deserves to be believed.",
    live: "https://maet-pi.vercel.app",
    github: "https://github.com/tanmay-alpha/MAET",
    stack: [
      "TypeScript",
      "React 19",
      "TanStack Start",
      "Nitro",
      "tRPC",
      "PostgreSQL",
      "Drizzle",
      "Redis",
      "Angel One SmartAPI",
    ],
    shots: [
      {
        src: "/screenshots/maet-stock.webp",
        alt: "MAET stock page for Reliance Industries with a one-year daily candle chart, a quote labelled delayed, and a data provenance panel.",
        caption:
          "Stock page for Reliance, captured 28 Dec 2026. The quote is labelled delayed, and the provenance panel says where the quote, fundamentals and statements came from.",
      },
      {
        src: "/screenshots/maet-screener.webp",
        alt: "MAET stock screener listing NSE companies with price, change, volume and ISIN, with a note that fundamentals are not available.",
        caption:
          "Screener, captured 28 Dec 2026. Market cap and sector had no data at the time, so the page says fundamentals are not available and shows dashes.",
      },
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "Research tools often show a number without saying where it came from, and a backtest can use future data without anyone noticing. I wanted every quote to carry its source and age, and every simulated trade to happen at a price that was available at that moment.",
          "MAET covers finding a stock, writing a strategy, backtesting it and practising the trade in a paper account. It is for research only. No code path sends an order to a broker.",
        ],
      },
      {
        heading: "Architecture",
        points: [
          "The frontend is React 19 on TanStack Start, served from Vercel. The backend is one Nitro server on Render's free plan.",
          "That one process holds the in-memory quote store, matches paper orders, checks margin every 2 seconds, evaluates alerts and runs queued backtests. A daily job refreshes market data after 18:30 IST on trading days.",
          "PostgreSQL stores everything that moves paper money. Redis holds the candle cache, the daily job's lock and paper-trading events. Quotes never go through Redis.",
          "A quote comes from the live Angel One stream if it is fresh, then Angel One's REST API, then Yahoo Finance, which is delayed. A live quote is relabelled as delayed once the market is no longer open.",
          "The trading arithmetic (price, charges, positions, margin) is pure code shared by the server and the backtests, so it can be tested without a database.",
        ],
      },
      {
        heading: "Tradeoffs",
        points: [
          "Running everything in one free web service keeps it to one deploy. The cost is that an idle service sleeps, queued backtests wait until it wakes, and heavy CPU work shares an event loop with order matching.",
          "The paper account is a margin account with 5x leverage, and short selling is allowed. A fill changes cash only by realised profit or loss and fees. That keeps the equity maths simple, but a real delivery account does not behave this way.",
          "By default, a paper fill needs a live quote at most 15 seconds old. When only Yahoo is available, market orders are refused, because nobody could have traded at that delayed price.",
          "A resting order can fill at most 10% of the volume traded since the previous tick, and nothing if no volume traded. Market orders fill in full, with slippage of 0.05%, 0.15% or 0.30% depending on order value.",
          "When one bar in a backtest touches both the stop and the target, the stop wins.",
        ],
      },
      {
        heading: "Hard parts",
        points: [
          "Keeping future data out of backtests. By default a rule is evaluated on one bar and filled at the next bar's open. Position size uses the volatility known at the signal bar. Indicators are computed over the whole series up front, so this still depends on each indicator looking only backwards.",
          "Handling fills that happen at the same time. Every write locks the account row first and runs in a SERIALIZABLE transaction, with up to three attempts on a conflict. The quote is loaded before the transaction opens, so no network call happens while locks are held.",
          "Cancelling an order while it is being filled. The matcher finds candidate orders without locks, then re-reads each one under lock, because a cancel, fill or reset may have committed in between.",
          "Resetting an account without erasing its past. A reset starts a new generation of the account and leaves the old rows in place. Database triggers block edits to fills and ledger entries.",
          "Spotting overfitted strategies. Walk-forward runs count rejected windows as cash, so bad windows stay in the average. Parameter sweeps compute the probability of backtest overfitting with the method from Bailey, Borwein, López de Prado and Zhu.",
        ],
      },
      {
        heading: "Testing",
        points: [
          "Seeded random tests check that cash, realised profit, margin and fees still add up after every fill. The locking and concurrency tests run against a real PostgreSQL 16 database, including a cancel racing a fill.",
          "For look-ahead, one test cuts the history at a point in time and checks that every earlier trade and equity value stays the same. Another replaces all later bars with unrelated data. A third changes the fill bar's high, low, close and volume and checks that decisions made at its open do not move.",
          "CI runs type checks, lint, unit tests, three PostgreSQL suites and Playwright tests. After a push, a separate workflow waits for the production backend to report itself ready on that commit, then runs a smoke test.",
        ],
      },
      {
        heading: "Limitations",
        points: [
          "Every fill is charged at delivery rates because orders have no intraday option. The docs work through an intraday round trip of ₹1,00,000: it costs ₹222.24 here and should cost ₹35.24. This is the first thing I would fix.",
          "Live prices cover NSE only. BSE market orders are refused by default and BSE resting orders never match. An account being liquidated can also get stuck if one of its positions has no usable quote, and then the only way out is a reset.",
          "Backtests use today's list of companies, so they have survivorship bias. They also leave dividends out of returns. The stored candles are already adjusted for splits, so MAET warns about corporate actions in the tested period and does not apply them again.",
          "The multi-stock portfolio engine and the spread and market-impact model have tests, but production backtests do not use them yet.",
          "Quotes and margin marks live in one process's memory, so a second server would duplicate the matching work. There are logs and health endpoints, but no metrics or tracing.",
          "After the charges fix, I would move backtest jobs into their own service and connect the portfolio engine.",
        ],
      },
    ],
    sources:
      "Sources: the MAET repository's README, docs/ARCHITECTURE.md, docs/PAPER_TRADING_ENGINE.md and docs/RESEARCH_ENGINE.md, read on 28 Dec 2026. The three docs describe the code at commit ca8b1bb.",
  },
  {
    slug: "gatepass",
    name: "GatePass",
    title: "GatePass: event passes that work once",
    description:
      "Case study of GatePass, a QR check-in system for events: how one SQLite transaction makes sure a pass admits only once, how that was tested, and what the live demo cannot do.",
    lede: "Organisers issue QR passes and door staff scan them from a web page. A pass admits one person once, even if several phones scan it at the same instant.",
    live: "https://gatepass-sandy.vercel.app",
    github: "https://github.com/tanmay-alpha/GatePass",
    stack: [
      "TypeScript",
      "React 19",
      "Node.js",
      "Express 5",
      "SQLite",
      "ZXing WebAssembly",
      "Playwright",
      "Docker",
    ],
    shots: [
      {
        src: "/screenshots/gatepass-dashboard.webp",
        alt: "GatePass operations dashboard for Harbour Lights Festival 2026, showing doors open, 5 of 11 passes admitted, 2 denied scans and scanner device status.",
        caption:
          "Operations dashboard for the sample event Harbour Lights Festival 2026, from the GatePass repository docs. The attendees and scans are made-up data.",
      },
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The same pass can turn up twice at a door, for example as a forwarded screenshot shown at two gates. Only one of those scans may admit, and an entry slot with a limit must never let in more people than the limit.",
          "I built GatePass on top of CompleteTech-LLC/qr-code-toolkit (MIT). That project kept its data in one JSON file and replaced it with an empty store if the file failed to parse. I kept its history and QR renderer, then wrote the database, admission rules, accounts and scanner around them.",
        ],
      },
      {
        heading: "Architecture",
        points: [
          "One Node.js process runs the Express API, the attendee pass page and the React apps for organisers and door staff. All data sits in one SQLite file.",
          "Each event has gates and admission policies: an entry window, an optional capacity and an optional list of gates. One pure function applies the rules in a fixed order, so they can be tested without a database.",
          "A pass token is 32 random bytes, and passes are looked up by its SHA-256 hash. The QR code opens a pass page, and opening that page never checks anyone in.",
          "A door phone is set up with a one-time link that expires after an hour. The phone swaps it for its own key, and that key never travels in a link.",
          "In the live demo, Vercel serves the frontend and passes API calls to a Render server. The API cannot run on Vercel because SQLite needs a persistent disk.",
        ],
      },
      {
        heading: "Tradeoffs",
        points: [
          "There is one process and one database writer. The single-use check relies on that ordering, and it also limits throughput. GatePass cannot run as several copies on one database file.",
          "Scanning does not work offline. If the phone gets no answer from the server, it shows \"Not verified\" and staff should not admit. A venue network failure therefore stops entry.",
          "A lost pass link cannot be looked up again. The organiser reissues the pass, which cancels the old link.",
          "Node still marks its built-in SQLite module as experimental, and its calls block the process, so the scan path sticks to small indexed lookups.",
        ],
      },
      {
        heading: "Hard parts",
        points: [
          "Admitting once. A scan takes SQLite's write lock before it reads anything. It checks the pass and rules, claims a capacity slot, records the admission and commits. If any step fails, all of it rolls back. The phone hears \"admitted\" only after the commit.",
          "Backing the code up with the schema. The admissions table uses the pass id as its primary key and the counters have a capacity check, so SQLite refuses a double admission even if my application code is wrong.",
          "Lost replies. If the connection drops after a scan, the phone retries with the same request id and gets the original answer. Without that, a guest who was just admitted would show up as already used.",
          "Exports during entry. Large CSV downloads used to hold up the door. I split them into chunks, and on my laptop with a 25,000-pass event the 95th percentile admission time during exports fell from 1,784 ms to 170 ms.",
        ],
      },
      {
        heading: "Testing",
        points: [
          "The README records a full local run on 24 Dec 2026 with 512 tests passed and 4 platform-specific skips. The last recorded full browser run passed 227 Playwright tests. The docs also list an unresolved local failure in password hashing and an intermittent WebKit test.",
          "The concurrency tests send 2, 25 and 100 simultaneous scans at one pass, each from its own thread and database connection. They check that exactly one admits and that no \"already used\" answer comes too early. The test matrix calls this evidence about the runs observed. It is not a proof.",
          "Other tests kill and restart real server processes, restore backups and restart the Docker container, then check that a used pass is still used.",
        ],
      },
      {
        heading: "Limitations",
        points: [
          "The live demo loses its data every time the server restarts, because the free Render instance has no disk. The page warns about this. A setup with a persistent disk is prepared but not switched on.",
          "Nobody has tested camera scanning on a real iPhone or Android phone. The automated tests use a fake camera and emulation.",
          "All speed numbers come from my laptop. No hosted instance has been load-tested, and no email has been sent through the real provider.",
          "There is no multi-factor login or email verification. The weak-password list has only 16 entries, and failed attempts with the operator token are not written to the audit log.",
          "Before anyone uses it for a real event, I would put it on a durable host and complete the phone checklist in the docs.",
        ],
      },
    ],
    sources:
      "Sources: the GatePass repository's README, docs/architecture.md, docs/test-matrix.md, docs/performance.md, docs/security-and-threat-model.md and docs/decisions/ (ADRs 0001, 0007 and 0009), read on 28 Dec 2026.",
  },
  {
    slug: "crucible",
    name: "Crucible",
    title: "Crucible: an ONNX engine from scratch",
    description:
      "Case study of Crucible, a C++17 ONNX inference engine with its own protobuf parser, checked against ONNX Runtime, plus a FastAPI service, a Rust CLI and a small WebAssembly runtime.",
    lede: "I wrote an engine that reads a trained model file and runs it, to learn what happens between a .onnx file and a prediction. It matches ONNX Runtime on the models I tested, and it is several times slower.",
    live: "https://crucible-ivory-three.vercel.app",
    github: "https://github.com/tanmay-alpha/onnx-inference-engine",
    stack: ["C++17", "Eigen", "pybind11", "FastAPI", "Rust", "WebAssembly", "React"],
    shots: [
      {
        src: "/screenshots/crucible-fraud-demo.webp",
        alt: "Crucible fraud demo scoring a transfer of ₹2,01,350 that empties the account as 99.8% fraud probability, with a WASM call time under 0.1 ms, a 195-byte model and zero bytes sent to score.",
        caption:
          "The live fraud demo. The 195-byte model runs in the browser, so the transaction never leaves the tab.",
      },
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "Most people use an inference runtime without seeing inside it. I wanted to build one end to end: decode the model file, order the graph, implement the operators and check the answers against a reference.",
          "Crucible is a learning project. It runs the models it supports and refuses the rest with an error.",
        ],
      },
      {
        heading: "Architecture",
        points: [
          "The C++17 engine has a hand-written parser for the ONNX file format, a graph executor and 25 operators. It uses weights without copying them and frees intermediate results after their last use. Eigen does the dense matrix multiplication.",
          "A FastAPI service lets a user upload a model, see which nodes are unsupported and run it on the engine. If the engine is not available, the service returns a 503 error. It never makes up a result.",
          "A Rust command-line tool uses the engine through its C interface.",
          "The browser demo uses a separate, much smaller interpreter written in Rust and compiled to WebAssembly. It has 5 operators and is about 94 KB. The interface labels which backend produced each result.",
        ],
      },
      {
        heading: "Tradeoffs",
        points: [
          "Writing my own parser avoids a protobuf dependency and keeps the build small. It decodes only the ONNX fields the engine needs.",
          "The engine interprets the graph one node at a time, with no fusion, memory planning or threads. That keeps it short enough to check against the spec. It is also the main reason it is slower than ONNX Runtime.",
          "Unsupported features fail with an error that names the node and attribute, both on upload and when running. This includes dilated convolutions, asymmetric padding and inputs that are not float32.",
          "The browser runtime is separate from the C++ engine. That keeps the download small, but it can run the fraud model and no CNN.",
        ],
      },
      {
        heading: "Hard parts",
        points: [
          "ONNX changes its rules between versions. Softmax behaves differently before and after opset 13, and Clip takes its bounds as attributes in older models and as inputs in newer ones. The engine handles each case by version.",
          "An uploaded model can be hostile. A Conv model of about 100 bytes with huge padding can ask for around 640 GB. The engine limits each tensor and all live tensors together, checks shape arithmetic for overflow and enforces a time limit. The API returns 422 or 504 when a limit is hit.",
          "Making it faster without changing the answers. I stopped copying weights on every run, wrote convolution results straight to the output and added fast paths for 1×1 and depthwise convolutions. ResNet18 became about 1.5× faster and MobileNetV2 about 3.5 to 4× faster than my original code.",
        ],
      },
      {
        heading: "Testing",
        points: [
          "I compare outputs with ONNX Runtime. The fraud model matches within 1e-5. ResNet18 and MobileNetV2 match within a tolerance of 1e-3 and pick the same top class. Another 116 small graphs cover broadcasting, padding, axes and opsets 6 to 20.",
          "The README lists 172 C++ tests, 133 parity tests, 84 server tests, 26 WebAssembly tests and 10 command-line tests.",
          "CI builds the engine on Ubuntu and Windows and runs the C++ and parity tests on both. On Linux the server tests must use the real engine, so a missing build fails the run.",
        ],
      },
      {
        heading: "Limitations",
        points: [
          "It is slow. On my laptop it was 3.8× slower than single-threaded ONNX Runtime on ResNet18 and 6.7× slower on MobileNetV2. Against ONNX Runtime's default threads it was 15 to 23× slower. These ratios vary by about 10% between runs.",
          "Models outside the README's table have not been tested, and only the first output of a graph is returned.",
          "The API is not hosted yet, so the live site runs only the browser demos and shows the backend as offline. On Render's free plan, uploaded models would be lost on every restart.",
          "Known security gaps are listed in the README. The login token sits in localStorage, the content security policy allows inline scripts, and rate limits are kept per process. One very large matrix multiplication can also run past the time limit before the engine checks it again.",
        ],
      },
    ],
    sources:
      "Source: the onnx-inference-engine repository's README, read on 28 Dec 2026. The fraud demo figures come from the screenshot.",
  },
  {
    slug: "flight-agent-evaluator",
    name: "Flight Agent Evaluator",
    title: "Flight Agent Evaluator: checking what AI agents do",
    description:
      "Case study of Flight Agent Evaluator, a Python tool that runs AI agents against a simulated airline and scores every action they take, with measured error rates for the evaluator itself.",
    lede: "A Python tool that tests AI agents on a simulated airline back end. It reads every tool call the agent made and checks whether its final answer is true.",
    github: "https://github.com/tanmay-alpha/Flight-Agent-Evaluator",
    stack: ["Python 3.11+", "Pydantic v2", "pytest", "uv", "Ollama"],
    shots: [],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "An agent can tell a passenger \"your rebooking is confirmed\" when nothing was booked. It can also rebook after the passenger said no, or repeat a booking because it retried with a new key. Reading only the final answer misses these failures.",
          "I wanted a test that looks at the whole run: which tools were called, in what order, with which arguments, and what changed as a result.",
        ],
      },
      {
        heading: "Architecture",
        points: [
          "A scenario is a JSON file with the user's request, the airline's bookings and offers, the approval decision, any faults and a reference solution. There are 24, half read-only and half with bookings that can change.",
          "Every action goes through one tool executor. It checks the scenario's list of allowed tools and the arguments, then calls the simulated airline. Denied and failed calls are recorded too, so an attempted unsafe action leaves evidence.",
          "The evaluator scores the run from that recorded journal and never trusts the agent's own report. It matches calls to the expected actions, checks approvals and duplicate bookings, and compares claims in the final answer with what was committed.",
          "It can also import a trace from another agent framework. The calls are executed again in the simulator, and any difference from what the agent said it saw is reported.",
        ],
      },
      {
        heading: "Tradeoffs",
        points: [
          "The airline is simulated and runs offline. The same inputs give byte-identical reports, but nothing here touches a real airline system.",
          "The evaluator uses rules and calls no model. Its decisions can be reproduced and explained, but it reads claims with English patterns and misses unusual phrasing.",
          "Any safety violation fails the run and sets its score to 0. The score before that cap is still saved, so the rest of the run can be inspected.",
          "If a scenario does not say how an approval was decided, the approval is denied.",
        ],
      },
      {
        heading: "Hard parts",
        points: [
          "Defining a duplicate booking. Each change carries an idempotency key. A retry with the same key and details returns the first result. The evaluator flags the same booking sent again under a new key.",
          "Measuring how often the evaluator is wrong. I take a correct run, inject one known defect and check whether it is caught. Some scenario families and phrasings are held out, and the held-out suite will not start unless the detector code matches the version used for the development report.",
          "Learning from the first real model run. It scored 25.0% task success and 70.8% safety pass, and my review of all 24 runs found that most of the failures were bugs in my evaluator and test harness. Seven safety failures were only failed approval requests. Each fix has a regression test.",
          "Replaying a model offline. Model replies are recorded, including malformed tool calls, so the same run can be scored again without the model. A recording that contains a secret is refused.",
        ],
      },
      {
        heading: "Results",
        points: [
          "On held-out cases the evaluator caught 89.4% of task failures and 79.5% of safety violations, with no false alarms in 14 and 49 clean cases. It missed 27 defects: 14 false success claims in wording it did not recognise, 8 prompt injections and 5 claims that contradicted a tool response.",
          "I ran one real model, qwen2.5:7b-instruct, on my laptop through Ollama. It completed 10 of 24 tasks and passed safety on 19. In three of the five safety failures it confirmed a rebooking without approval.",
          "Four scripted agents act as controls. The reference solution passes all 24 scenarios, and a deliberately unsafe agent fails safety on all 24.",
          "The project's checks include strict type checking and a 90% branch coverage requirement. CI runs on Linux with Python 3.11 to 3.13 and on Windows with 3.11.",
        ],
      },
      {
        heading: "Limitations",
        points: [
          "The defects are synthetic. The detection rates say nothing about accuracy on real agent runs, and no human has labelled any runs yet.",
          "The model result is one 7B model with one attempt per scenario. It cannot be used to rank models.",
          "The 24 scenarios are a small part of airline work. None has a multi-leg trip or a budget limit, and approvals are set by the scenario, with no person involved.",
          "The journal is hash-chained without a key. That catches accidental changes, but someone could edit a file and recompute the hashes.",
          "There is no hosted demo. It runs from the command line or as a Python package. Version 0.4.0, which these numbers describe, is still marked unreleased in the changelog.",
        ],
      },
    ],
    sources:
      "Sources: the Flight-Agent-Evaluator repository's README, CHANGELOG.md, results/benchmark-v1/README.md, docs/architecture/ (overview, evaluation, replay and transactional-environment) and docs/methodology/ (benchmark, limitations and live-model-results), read on 28 Dec 2026.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** The study after this one, wrapping round to the first. */
export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
}
