import { useEffect, useState } from "react";
import { BsList, BsMoon, BsSun, BsX } from "react-icons/bs";
import { navItems } from "../data/portfolio";

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 z-30 flex justify-center transition-all duration-300 ease-out ${
        scrolled ? "px-4 pt-3" : "px-0 pt-0"
      }`}
    >
      <header
        className={`pointer-events-auto transition-all duration-300 ease-out ${
          scrolled
            ? "site-nav w-[92%] max-w-4xl rounded-full border border-line/90 px-4 py-2 shadow-lg sm:w-[70%]"
            : "w-full max-w-4xl rounded-none border border-transparent bg-transparent px-5 py-3.5 shadow-none sm:px-8"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {scrolled && (
            <a
              href="#top"
              onClick={() => setActiveHref("")}
              className="bg-linear-to-r from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] bg-clip-text pl-1 text-[14.7px] font-medium tracking-wider text-transparent transition-opacity hover:opacity-80 dark:from-[#bfdbfe] dark:via-[#60a5fa] dark:to-[#3b82f6]"
            >
              AADITYA
            </a>
          )}

          <nav
            aria-label="Primary"
            className={`hidden items-center sm:flex ${
              scrolled ? "gap-6 lg:gap-7" : "flex-1 justify-center gap-8 md:gap-12"
            }`}
          >
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[13.23px] font-medium transition-colors sm:text-[13.65px] ${
                    isActive
                      ? "bg-linear-to-r from-[#3b82f6] to-[#1d4ed8] bg-clip-text text-transparent dark:from-[#bfdbfe] dark:to-[#60a5fa]"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-linear-to-r from-[#3b82f6] to-[#1d4ed8] dark:from-[#93c5fd] dark:to-[#3b82f6]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(event) => onToggleTheme(event)}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-[35.2px] w-[35.2px] shrink-0 items-center justify-center rounded-full border border-line bg-surface/90 text-body transition-colors hover:border-line-hover hover:text-ink"
            >
              {theme === "dark" ? (
                <BsSun className="h-[15.4px] w-[15.4px]" aria-hidden="true" />
              ) : (
                <BsMoon className="h-[15.4px] w-[15.4px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface/90 text-body transition-colors hover:border-line-hover hover:text-ink sm:hidden"
            >
              {menuOpen ? (
                <BsX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <BsList className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="site-nav mt-2 rounded-xl border border-line px-3 pb-2 pt-2 sm:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMenuOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`py-2 text-[15.44px] font-medium transition-colors ${
                      isActive ? "text-accent-bright" : "text-body hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
