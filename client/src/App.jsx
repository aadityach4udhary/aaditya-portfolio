import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import ContactFooter from "./components/ContactFooter";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("ac-portfolio-theme-v2") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#0a0b0e" : "#f6f8fb");
    }
    try {
      localStorage.setItem("ac-portfolio-theme-v2", theme);
    } catch {
      // Theme still applies for this session when storage is unavailable.
    }
  }, [theme]);

  function handleToggleTheme(event) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    let x = event?.clientX ?? 0;
    let y = event?.clientY ?? 0;
    if (x === 0 && y === 0 && event?.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 850,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  }

  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-300" id="top">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <div className="mx-auto w-full max-w-6xl border-x border-line/70">
        <Hero />

        <main className="w-full divide-y divide-line/70 border-y border-line/70">
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
        </main>

        <ContactFooter />
      </div>
    </div>
  );
}

export default App;
