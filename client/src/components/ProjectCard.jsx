import { BsBoxArrowUpRight, BsGithub } from "react-icons/bs";

const projectTagClass =
  "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[12.1px] font-medium leading-4 text-body";

export default function ProjectCard({ project }) {
  return (
    <article
      className={`flex flex-col rounded-2xl border border-line bg-surface/40 p-5 sm:p-6 ${
        project.preview ? "" : "md:col-span-2"
      }`}
    >
      {project.preview && project.url && (
        <figure className="m-0 mb-5">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.name} website`}
            className="group block overflow-hidden rounded-xl border border-line bg-surface"
          >
            <img
              src={project.preview}
              alt={`${project.name} website preview`}
              width="1280"
              height="720"
              className="aspect-video w-full object-cover object-top grayscale transition-all duration-500 ease-out group-hover:scale-[1.018] group-hover:grayscale-0"
              loading="lazy"
            />
          </a>
        </figure>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[1.03125rem] font-medium tracking-tight text-ink">{project.name}</h3>
          <p className="mt-0.5 text-xs text-muted">{project.meta}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[0.945rem] font-medium text-body transition-colors hover:border-accent/50 hover:text-ink"
            >
              <BsBoxArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              Live Demo
            </a>
          )}
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body transition-colors hover:border-accent/50 hover:text-ink"
          >
            <BsGithub className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>

      <p className="mt-2.5 text-sm font-normal leading-relaxed text-body">
        {project.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {project.technologies.map((tech) => (
          <span className={projectTagClass} key={tech}>
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
