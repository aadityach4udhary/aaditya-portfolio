import { useState } from "react";
import { BsArrowRight, BsCheck2, BsCopy, BsEnvelope, BsFileEarmarkText } from "react-icons/bs";
import { email } from "../data/portfolio";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <section
      className="relative overflow-hidden pb-10 pt-20 sm:pb-12 sm:pt-24"
      aria-labelledby="profile-name"
    >
      <div className="ember-horizon anim-sunrise pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="ember-glow-orb anim-breathe pointer-events-none absolute left-1/2 top-[42%] h-85 w-[min(780px,110vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-bg"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="min-w-0 flex-1 text-center md:text-left">
            <h1
              id="profile-name"
              className="mx-auto max-w-[20ch] text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl md:mx-0"
            >
              <span className="anim-word-wrap">
                <span className="anim-word">Aaditya</span>
              </span>{" "}
              <span className="anim-word-wrap">
                <span className="anim-word anim-word-2">Chaudhary</span>
              </span>
            </h1>

            <p className="anim-rise mt-1 text-xs font-normal text-muted sm:text-sm">
              Full Stack Web Developer
            </p>

            <p className="anim-rise-2 mx-auto mt-4 max-w-[58ch] text-sm font-normal leading-relaxed text-body md:mx-0">
              Final-year BCA student at Indira Gandhi National Open University (IGNOU). I build web
              apps with React, Node.js, MongoDB, and PostgreSQL—focused on clean interfaces and
              reliable backends and solving real world problems.
            </p>

            <div className="anim-rise-2 mt-5 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[0.945rem] font-medium text-ink-foreground shadow-sm transition-all duration-200 hover:bg-ink-hover"
              >
                <BsFileEarmarkText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                View Resume
                <BsArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-[0.945rem] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-surface-hover"
              >
                <BsEnvelope className="h-3.5 w-3.5 shrink-0 text-accent-bright" aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </div>

          <div className="anim-rise order-first shrink-0 md:order-last">
            <img
              className="h-20 w-20 rounded-full border border-line/60 object-cover object-top shadow-lg sm:h-24 sm:w-24 md:h-28 md:w-28"
              src="/profile.jpg"
              alt="Aaditya Chaudhary"
              width="112"
              height="112"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
