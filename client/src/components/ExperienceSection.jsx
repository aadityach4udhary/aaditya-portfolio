import { BsBriefcase } from "react-icons/bs";
import { experiences, pillTagClass } from "../data/portfolio";

export default function ExperienceSection() {
  return (
    <section className="reveal-section scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10" id="experience">
      <div className="mb-5 flex items-center gap-2.5 text-ink">
        <BsBriefcase className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
        <h2 className="text-base font-medium tracking-[-0.015em] sm:text-lg">Experience</h2>
      </div>

      <div className="space-y-6 sm:ml-10 md:ml-24 lg:ml-36">
        {experiences.map((item, index) => (
          <div key={`${item.role}-${item.organization}`}>
            {index > 0 && <hr className="mb-6 w-16 border-t border-line" aria-hidden="true" />}

            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <h3 className="text-[1.134rem] font-medium tracking-tight text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-[1.06rem] font-normal text-body">{item.organization}</p>
                </div>
                {item.period && <span className="text-[1.06rem] font-normal text-muted">{item.period}</span>}
              </div>

              {item.points?.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm font-normal leading-relaxed text-body"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {item.highlights?.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.highlights.map((tech) => (
                    <span className={`${pillTagClass} min-h-[25.5px] py-1`} key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
