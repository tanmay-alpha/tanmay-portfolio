import Image from "next/image";

const LINKS = [
  { label: "GitHub", href: "https://github.com/tanmay-alpha" },
  { label: "LinkedIn", href: "https://linkedin.com/in/tanmaymangal" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

export function Hero() {
  return (
    <section id="top" className="pb-16 pt-[88px] md:pb-24 md:pt-24">
      <div className="shell">
        <h1 className="hero-name">
          Tanmay <br className="md:hidden" />
          Mangal
        </h1>

        <div className="mt-7 grid gap-10 md:mt-10 md:grid-cols-[1fr_300px] md:gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          <div className="md:self-end">
            <p className="max-w-[27ch] text-[clamp(21px,2.5vw,31px)] font-medium leading-[1.32] tracking-[-0.015em] text-text-1">
              I&rsquo;m a computer science student at VIT Bhopal. I started
              coding to understand the stock market, and most of what I build
              still has something to do with money.
            </p>

            <p className="body-text mt-5">
              <span className="font-semibold text-success">Free right now</span>{" "}
              for freelance work, internships and AI or full-stack roles.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex">
              <a href="#work" className="btn-primary">
                See my work
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </div>

            <ul className="mt-4 flex flex-wrap gap-x-6">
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

          <Image
            src="/tanmay.jpg"
            alt="Portrait of Tanmay Mangal"
            width={880}
            height={880}
            priority
            sizes="(min-width: 1024px) 460px, (min-width: 768px) 375px, 100vw"
            quality={80}
            className="mat aspect-square w-full object-cover md:aspect-[4/5] lg:aspect-[1/1.04]"
          />
        </div>
      </div>
    </section>
  );
}
