import type { Project } from '../types'
import { Tag } from './Tag'

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (project: Project) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group relative w-full overflow-hidden rounded-[22px] border border-black/10 bg-white/60 text-left shadow-[0_18px_60px_-38px_rgba(0,0,0,0.55)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_26px_90px_-45px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/7"
    >
      <div className="relative">
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          className="h-[220px] w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:h-[240px]"
          loading="lazy"
          decoding="async"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80 transition group-hover:opacity-90" />

        <div className="absolute left-4 top-4 flex gap-2">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur">
            {project.status}
          </span>
          <span className="hidden items-center rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur sm:inline-flex">
            {project.year}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-[12px] font-medium tracking-[0.18em] text-white/80">
            {project.location}
          </div>
          <div className="mt-1 text-[20px] font-semibold tracking-tight text-white sm:text-[22px]">
            {project.title}
          </div>
          <div className="mt-1 line-clamp-1 text-[13px] text-white/75">{project.subtitle}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-4 pb-4 pt-4">
        {project.tags.slice(0, 3).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </button>
  )
}

