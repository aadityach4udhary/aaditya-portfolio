import {
  BsEnvelope,
  BsFileEarmarkText,
  BsLinkedin,
  BsTwitterX,
} from "react-icons/bs";
import { email, links } from "../data/portfolio";

export default function ContactFooter() {
  return (
    <footer
      className="ember-footer reveal-section scroll-mt-24 w-full overflow-hidden px-5 pb-4 pt-8 text-body sm:px-8 sm:pb-6 sm:pt-10"
      id="contact"
    >
      <div className="mx-auto max-w-6xl">
        <div>
          <div className="flex items-center gap-2.5 text-ink">
            <BsEnvelope className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
            <h2 className="text-base font-medium tracking-[-0.015em] sm:text-lg">Contact</h2>
          </div>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-base font-medium leading-snug tracking-[-0.015em] sm:text-lg">
              <span className="block text-ink">Let&apos;s build something</span>
              <span className="block text-muted">great together.</span>
            </p>

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.945rem] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-surface-hover"
              >
                <BsEnvelope className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.945rem] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-surface-hover"
              >
                <BsLinkedin className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.945rem] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-surface-hover"
              >
                <BsTwitterX className="h-3 w-3 shrink-0 text-muted" aria-hidden="true" />
                X (Twitter)
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[0.945rem] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-surface-hover"
              >
                <BsFileEarmarkText className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-end border-t border-line pt-5 text-[0.945rem] text-muted sm:mt-10">
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none -mb-2 mt-8 flex w-full select-none items-center justify-center overflow-hidden sm:-mb-4 sm:mt-12"
      >
        <span className="footer-watermark-text inline-block whitespace-nowrap text-center font-semibold leading-[0.8] tracking-wide select-none">
          Aaditya
        </span>
      </div>
    </footer>
  );
}
