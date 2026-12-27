import { LastUpdated } from "@/components/ui/last-updated";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[14px] text-text-3">
        <p>
          Tanmay Mangal, VIT Bhopal
          <LastUpdated />
        </p>
        <div className="flex gap-x-6">
          <a
            href="https://github.com/tanmay-alpha/tanmay-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Site source
          </a>
          <a href="#top" className="nav-link">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
