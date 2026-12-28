export default function SectionRail({ icon: HeadingIcon, title, note }) {
  return (
    <div className="min-w-0 lg:col-span-3">
      <div className="lg:sticky lg:top-20">
        <div className="flex items-center gap-2.5 text-ink">
          <HeadingIcon className="h-4.5 w-4.5 shrink-0 text-accent-bright" aria-hidden="true" />
          <h2 className="min-w-0 text-base font-medium tracking-[-0.015em] sm:text-lg">{title}</h2>
        </div>
      </div>
    </div>
  );
}
