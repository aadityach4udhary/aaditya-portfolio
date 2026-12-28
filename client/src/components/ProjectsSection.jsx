import { BsCodeSlash } from "react-icons/bs";
import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section className="reveal-section scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10" id="projects">
      <div className="mb-5 flex items-center gap-2.5 text-ink">
        <BsCodeSlash className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
        <h2 className="text-base font-medium tracking-[-0.015em] sm:text-lg">Projects</h2>
      </div>

      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
