type Service = {
  title: string;
  body: string;
  evidence: string;
};

const SERVICES: ReadonlyArray<Service> = [
  {
    title: "Web applications",
    body: "Responsive sites, business portals, dashboards and full-stack apps.",
    evidence: "GatePass, FinCalc India",
  },
  {
    title: "Backend and data systems",
    body: "APIs, databases, authentication, data processing and automation.",
    evidence: "GatePass, MAET",
  },
  {
    title: "Applied AI and ML",
    body: "Practical AI integrations, evaluation tooling and data workflows.",
    evidence: "Flight Agent Evaluator, Crucible, Lumint",
  },
  {
    title: "Financial technology",
    body: "Dashboards, research tools, screening interfaces and analytical tools.",
    evidence: "MAET, RegimeShift, TradeVed internship",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="section-heading">What I can help build</h2>
          <p className="body-text mt-5">
            Selected projects, one person, direct communication.
          </p>
          <a href="#contact" className="btn-primary mt-8">
            Discuss a project
          </a>
        </div>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <h3 className="item-heading">{service.title}</h3>
              <p className="body-text mt-2">{service.body}</p>
              <p className="mt-3 text-[14px] text-text-3">
                Seen in {service.evidence}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
