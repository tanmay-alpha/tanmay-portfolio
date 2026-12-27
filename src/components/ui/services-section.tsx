const SERVICES: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Websites and dashboards",
    body: "Business sites, admin panels and full web apps.",
  },
  {
    title: "Backends",
    body: "APIs, databases, logins and the boring automation nobody wants to do by hand.",
  },
  {
    title: "AI features",
    body: "Adding a model to your product, and testing that it behaves.",
  },
  {
    title: "Finance tools",
    body: "Screeners, calculators and research dashboards.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 className="section-heading">Hire me</h2>
          <p className="body-text mt-5">
            It&rsquo;s just me, so you&rsquo;ll be talking to the person
            writing the code.
          </p>
          <a href="#contact" className="btn-primary mt-8">
            Tell me about it
          </a>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-10">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <h3 className="item-heading">{service.title}</h3>
              <p className="body-text mt-2">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
