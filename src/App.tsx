import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Container } from './components/Container'
import { ProjectCard } from './components/ProjectCard'
import { ProjectModal } from './components/ProjectModal'
import { Tag } from './components/Tag'
import { allTags, projects } from './data/projects'
import { applyTheme, getStoredTheme, setStoredTheme, type ThemeMode } from './theme'
import type { Project } from './types'

function App() {
  const [activeTag, setActiveTag] = useState<string>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const [theme, setTheme] = useState<ThemeMode>('light')

  useEffect(() => {
    const stored = getStoredTheme()
    const initial: ThemeMode = stored ?? 'light'
    setTheme(initial)
    applyTheme(initial)
  }, [])

  function toggleTheme() {
    setTheme((t) => {
      const next: ThemeMode = t === 'dark' ? 'light' : 'dark'
      applyTheme(next)
      setStoredTheme(next)
      return next
    })
  }

  const visible = useMemo(() => {
    if (activeTag === 'All') return projects
    return projects.filter((p) => p.tags.includes(activeTag))
  }, [activeTag])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/50 backdrop-blur dark:border-white/10 dark:bg-black/20">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/60 text-[12px] font-semibold tracking-[0.22em] text-black/70 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                AS
              </div>
              <div className="leading-tight">
                <div className="text-[13px] font-semibold tracking-tight text-black/90 dark:text-white/90">
                  Architectural Studio
                </div>
                <div className="text-[11px] font-medium tracking-[0.22em] text-black/70 dark:text-white/55">
                  PORTFOLIO
                </div>
              </div>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <a
                href="#projects"
                className="rounded-full px-3 py-2 text-[13px] font-medium text-black/70 transition hover:bg-black/5 hover:text-black dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="rounded-full px-3 py-2 text-[13px] font-medium text-black/70 transition hover:bg-black/5 hover:text-black dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
              >
                Contact
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-2 text-[13px] font-semibold text-black/75 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)] dark:border-white/10 dark:bg-white/5 dark:text-white/75"
                aria-label="Toggle theme"
              >
                <span className="text-[12px] font-medium tracking-[0.22em]">
                  {theme === 'dark' ? 'DARK' : 'LIGHT'}
                </span>
              </button>
              <a
                href="#projects"
                className="rounded-full border border-black/10 bg-black px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)] dark:border-white/10"
              >
                View work
              </a>
            </div>
          </div>
        </Container>
      </header>

      <main>
        <section className="pt-12 sm:pt-16">
          <Container>
            <div className="grid gap-10 sm:grid-cols-12 sm:items-end">
              <motion.div
                className="sm:col-span-7"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-[11px] font-medium tracking-[0.22em] text-black/75 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/60">
                  SELECTED WORK · 2024—2026
                </div>
                <h1 className="mt-5 text-balance text-[40px] font-semibold leading-[1.02] tracking-tight text-black/95 dark:text-white/95 sm:text-[56px]">
                  Premium architecture presented with quiet confidence.
                </h1>
                <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-black/80 dark:text-white/70">
                  A polished portfolio experience for clients—focused imagery, clear project data, and
                  a calm, high-end visual language.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="rounded-full border border-black/10 bg-black px-5 py-3 text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)] dark:border-white/10"
                  >
                    Explore projects
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-black/10 bg-white/60 px-5 py-3 text-[13px] font-semibold text-black/80 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-champagne)] dark:border-white/10 dark:bg-white/5 dark:text-white/80"
                  >
                    Request a meeting
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="sm:col-span-5"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="overflow-hidden rounded-[26px] border border-black/10 bg-white/60 shadow-[0_35px_120px_-70px_rgba(0,0,0,0.8)] backdrop-blur dark:border-white/10 dark:bg-white/5">
                  <div className="border-b border-black/10 px-5 py-4 dark:border-white/10">
                    <div className="text-[11px] font-medium tracking-[0.22em] text-black/70 dark:text-white/55">
                      STUDIO SNAPSHOT
                    </div>
                  </div>
                  <div className="grid gap-0">
                    {[
                      ['Approach', 'Minimal forms, rich materials, precise light.'],
                      ['Deliverables', 'Architecture · Interiors · Landscape'],
                      ['Client-ready', 'Clear specs, curated imagery, premium layout.'],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-start justify-between gap-6 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                      >
                        <div className="text-[12px] font-medium tracking-[0.18em] text-black/70 dark:text-white/60">
                          {k}
                        </div>
                        <div className="text-right text-[13px] leading-relaxed text-black/75 dark:text-white/75">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section id="projects" className="pt-12 sm:pt-16">
          <Container>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[11px] font-medium tracking-[0.22em] text-black/70 dark:text-white/55">
                  PROJECTS
                </div>
                <h2 className="mt-2 text-[26px] font-semibold tracking-tight text-black/90 dark:text-white/90 sm:text-[32px]">
                  Selected work
                </h2>
                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-black/75 dark:text-white/65">
                  Click a project to open a client-ready detail view with gallery and project data.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTag('All')}
                  className={[
                    'rounded-full border px-3 py-2 text-[12px] font-semibold tracking-wide transition',
                    activeTag === 'All'
                      ? 'border-[color:var(--color-champagne)] bg-[color:var(--color-champagne)]/20 text-black dark:text-white'
                      : 'border-black/10 bg-white/60 text-black/70 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-white/70',
                  ].join(' ')}
                >
                  All
                </button>
                {allTags.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTag(t)}
                    className={[
                      'rounded-full border px-3 py-2 text-[12px] font-semibold tracking-wide transition',
                      activeTag === t
                        ? 'border-[color:var(--color-champagne)] bg-[color:var(--color-champagne)]/20 text-black dark:text-white'
                        : 'border-black/10 bg-white/60 text-black/70 hover:bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-white/70',
                    ].join(' ')}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              className="mt-7 grid gap-4 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.06 } },
              }}
            >
              {visible.map((p) => (
                <motion.div
                  key={p.id}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                  }}
                >
                  <ProjectCard project={p} onOpen={(proj) => setOpen(proj)} />
                </motion.div>
              ))}
            </motion.div>
          </Container>
        </section>

        <section id="contact" className="pb-14 pt-14 sm:pb-20 sm:pt-20">
          <Container>
            <div className="overflow-hidden rounded-[26px] border border-black/10 bg-white/60 shadow-[0_35px_120px_-80px_rgba(0,0,0,0.8)] backdrop-blur dark:border-white/10 dark:bg-white/5">
              <div className="grid gap-8 p-6 sm:grid-cols-12 sm:gap-10 sm:p-10">
                <div className="sm:col-span-7">
                  <div className="text-[11px] font-medium tracking-[0.22em] text-black/70 dark:text-white/55">
                    CONTACT
                  </div>
                  <div className="mt-2 text-[24px] font-semibold tracking-tight text-black/90 dark:text-white/90 sm:text-[30px]">
                    Share your brief.
                  </div>
                  <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-black/75 dark:text-white/65">
                    This is placeholder content for now. When you’re ready, we can add a real contact
                    form, WhatsApp link, or email workflow.
                  </p>
                </div>

                <div className="sm:col-span-5">
                  <div className="rounded-[18px] border border-black/10 bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="text-[12px] font-medium tracking-[0.22em] text-black/55 dark:text-white/55">
                      DETAILS
                    </div>
                    <div className="mt-4 grid gap-3 text-[13px] text-black/75 dark:text-white/75">
                      <div className="flex items-baseline justify-between gap-5">
                        <div className="text-black/55 dark:text-white/55">Email</div>
                        <div className="font-semibold">studio@example.com</div>
                      </div>
                      <div className="flex items-baseline justify-between gap-5">
                        <div className="text-black/55 dark:text-white/55">Phone</div>
                        <div className="font-semibold">+91 00000 00000</div>
                      </div>
                      <div className="flex items-baseline justify-between gap-5">
                        <div className="text-black/55 dark:text-white/55">Services</div>
                        <div className="font-semibold">Architecture · Interiors</div>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Tag>Client-ready</Tag>
                      <Tag>Fast loading</Tag>
                      <Tag>Self-contained</Tag>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-black/10 py-8 text-center text-[12px] text-black/55 dark:border-white/10 dark:text-white/55">
        <Container>
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="font-medium tracking-[0.22em]">© {new Date().getFullYear()} STUDIO</div>
            <div>Designed for premium project presentation.</div>
          </div>
        </Container>
      </footer>

      <AnimatePresence>
        {open ? (
          <ProjectModal key={open.id} project={open} onClose={() => setOpen(null)} />
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default App
