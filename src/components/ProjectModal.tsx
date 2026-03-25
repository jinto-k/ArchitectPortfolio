import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { Project } from '../types'
import { Container } from './Container'
import { Tag } from './Tag'

function useLockBodyScroll(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isLocked])
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = useMemo(() => project.gallery[activeIdx] ?? project.cover, [activeIdx, project])

  useLockBodyScroll(true)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setActiveIdx((i) => Math.min(i + 1, project.gallery.length - 1))
      if (e.key === 'ArrowLeft') setActiveIdx((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, project.gallery.length])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      className="fixed inset-0 z-50"
    >
      <motion.button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <div className="absolute inset-0 overflow-y-auto">
        <Container>
          <div className="pb-10 pt-6 sm:pb-14 sm:pt-10">
            <motion.div
              className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0b0b0f] shadow-[0_40px_140px_-70px_rgba(0,0,0,0.85)]"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="relative">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="h-[330px] w-full object-cover sm:h-[440px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur">
                      {project.status}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur">
                      {project.year}
                    </span>
                    <span className="hidden items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur sm:inline-flex">
                      {project.location}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)]"
                    aria-label="Close dialog"
                  >
                    <span className="text-lg leading-none">×</span>
                  </button>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-[12px] font-medium tracking-[0.18em] text-white/75">
                    {project.subtitle}
                  </div>
                  <div className="mt-1 text-[28px] font-semibold tracking-tight text-white sm:text-[34px]">
                    {project.title}
                  </div>
                  {active.caption ? (
                    <div className="mt-2 max-w-3xl text-[13px] text-white/75">{active.caption}</div>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-0 bg-white/95 text-black dark:bg-[#0b0b0f] dark:text-white">
                <div className="border-t border-black/10 px-5 py-5 dark:border-white/10 sm:px-7 sm:py-7">
                  <div className="grid gap-6 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <div className="text-[12px] font-medium tracking-[0.22em] text-black/55 dark:text-white/55">
                        OVERVIEW
                      </div>
                      <p className="mt-3 text-[15px] leading-relaxed text-black/80 dark:text-white/80">
                        {project.overview}
                      </p>

                      <ul className="mt-5 grid gap-2">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-[14px] text-black/75 dark:text-white/75"
                          >
                            <span className="mt-[7px] inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-champagne)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="sm:col-span-5">
                      <div className="rounded-[18px] border border-black/10 bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
                        <div className="text-[12px] font-medium tracking-[0.22em] text-black/55 dark:text-white/55">
                          PROJECT DATA
                        </div>

                        <dl className="mt-4 grid gap-3 text-[13px]">
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-black/55 dark:text-white/55">Area</dt>
                            <dd className="font-medium text-black/80 dark:text-white/80">
                              {project.area}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-black/55 dark:text-white/55">Roles</dt>
                            <dd className="font-medium text-black/80 dark:text-white/80">
                              {project.roles.join(' · ')}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-black/55 dark:text-white/55">Location</dt>
                            <dd className="font-medium text-black/80 dark:text-white/80">
                              {project.location}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((t) => (
                            <Tag key={t}>{t}</Tag>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/10 px-5 py-5 dark:border-white/10 sm:px-7 sm:py-7">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-[12px] font-medium tracking-[0.22em] text-black/55 dark:text-white/55">
                      GALLERY
                    </div>
                    <div className="text-[12px] text-black/55 dark:text-white/55">
                      Use ← → keys
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {project.gallery.map((img, idx) => {
                      const selected = idx === activeIdx
                      return (
                        <button
                          key={img.src + idx}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={[
                            'relative overflow-hidden rounded-[16px] border bg-white/60 text-left shadow-sm transition',
                            selected
                              ? 'border-[color:var(--color-champagne)] ring-2 ring-[color:var(--color-champagne)]'
                              : 'border-black/10 hover:-translate-y-0.5 hover:border-black/20 dark:border-white/10 dark:hover:border-white/20',
                          ].join(' ')}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="h-[110px] w-full object-cover sm:h-[120px]"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80" />
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </div>
  )
}

