import { BsLayers } from "react-icons/bs";
import { pillTagClass, skillGroups } from "../data/portfolio";

export default function SkillsSection() {
  return (
    <section className="reveal-section scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10" id="skills">
      <div className="mb-6 flex items-center gap-2.5 text-ink">
        <BsLayers className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
        <h2 className="text-base font-medium tracking-[-0.015em] sm:text-lg">Skills</h2>
      </div>

      <div className="space-y-6 sm:ml-10 md:ml-24 lg:ml-36">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2.5 text-xs font-medium uppercase tracking-wide text-muted">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.skills.map(({ name, Icon: SkillIcon, textIcon, color }) => (
                <span className={pillTagClass} key={name}>
                  {SkillIcon ? (
                    <SkillIcon
                      className="h-[15.5px] w-[15.5px] shrink-0"
                      style={{ color }}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="text-[12px] font-medium tracking-tight"
                      style={{ color }}
                      aria-hidden="true"
                    >
                      {textIcon}
                    </span>
                  )}
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
