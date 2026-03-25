import type { PropsWithChildren } from 'react'

export function Tag({ children }: PropsWithChildren) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-[11px] font-medium tracking-wide text-black/80 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/70">
      {children}
    </span>
  )
}

