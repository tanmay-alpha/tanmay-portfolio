import Image from "next/image";

const LINKS = [
  { label: "GitHub", href: "https://github.com/tanmay-alpha" },
  { label: "LinkedIn", href: "https://linkedin.com/in/tanmaymangal" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

export function Hero() {
  return (
    <section id="top" className="pb-16 pt-24 md:pb-24 md:pt-32">
      <div className="shell grid items-center gap-12 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_400px] lg:gap-20">
        <div>
          <h1 className="hero-name">
            Tanmay <br />
            Mangal
          </h1>

          <p className="mt-8 max-w-[30ch] text-[clamp(20px,2.3vw,27px)] leading-[1.4] text-text-1">
            I build financial research tools, full-stack products and applied
            ML systems.
          </p>

          <p className="body-text mt-4 max-w-[52ch]">
            B.Tech CSE student at VIT Bhopal, graduating 2028. I like projects
            where correctness matters.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              View my work
            </a>
            <a href="#contact" className="btn-secondary">
              Discuss a project
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-6">
            {LINKS.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="text-link"
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <figure className="max-w-[400px]">
          <Image
            src="/tanmay.jpg"
            alt="Portrait of Tanmay Mangal"
            width={880}
            height={880}
            priority
            sizes="(min-width: 1024px) 500px, (min-width: 768px) 375px, 500px"
            quality={80}
            className="aspect-[4/5] w-full rounded-xl object-cover"
          />
          <figcaption className="mt-4 text-[14px] leading-[1.6] text-text-2">
            <span className="font-semibold text-success">Available</span> for
            selected freelance projects, internships and AI/ML or full-stack
            roles.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
