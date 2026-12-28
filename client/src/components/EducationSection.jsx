import { BsMortarboard } from "react-icons/bs";
import { coursework, pillTagClass } from "../data/portfolio";

export default function EducationSection() {
  return (
    <section className="reveal-section scroll-mt-24 px-5 py-8 sm:px-8 sm:py-10" id="education">
      <div className="mb-6 flex items-center gap-2.5 text-ink">
        <BsMortarboard className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
        <h2 className="text-base font-medium tracking-[-0.015em] sm:text-lg">Education</h2>
      </div>

      <div className="space-y-6 sm:ml-10 md:ml-24 lg:ml-36">
        <div>
          <h3 className="text-[1.134rem] font-medium tracking-tight text-ink">
            Bachelor of Computer Applications (BCA)
          </h3>
          <p className="mt-0.5 text-[1.06rem] font-normal text-body">
            Indira Gandhi National Open University (IGNOU)
          </p>
          <p className="mt-0.5 text-[1.06rem] font-normal text-muted">
            2024 - 2027  &#183;  Delhi, India
          </p>
        </div>

        <div>
          <h4 className="mb-2.5 text-[0.9075rem] font-medium uppercase tracking-wide text-muted">
            Coursework
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {coursework.map((course) => (
              <span
                className={`${pillTagClass} min-h-[25.5px] py-1`}
                key={course}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
