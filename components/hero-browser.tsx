'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useSearchContext } from 'fumadocs-ui/contexts/search'
import { ArrowRightIcon, FileTextIcon, SearchIcon } from '@/components/icons'

export interface HeroGroup {
  /** Filter value, also the key returned in `HeroLink.group`. */
  key: string
  label: string
  count: number
}

export interface HeroLink {
  name: string
  url: string
  group: string
}

interface HeroBrowserProps {
  groups: HeroGroup[]
  links: HeroLink[]
}

/**
 * The command-bar panel under the hero: a shortcut into the search dialog, then
 * the first pages of each workshop, filterable by workshop.
 */
export function HeroBrowser({ groups, links }: HeroBrowserProps) {
  const { enabled, hotKey, setOpenSearch } = useSearchContext()
  const [active, setActive] = useState('all')
  const visibleLinks = active === 'all' ? links : links.filter((link) => link.group === active)

  return (
    <div className="overflow-hidden rounded-2xl border bg-fd-card/70 shadow-xl backdrop-blur-md">
      <button
        type="button"
        onClick={() => setOpenSearch(true)}
        className="flex w-full items-center gap-3 border-b px-4 py-3.5 text-left transition-colors hover:bg-fd-accent/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fd-ring"
      >
        <SearchIcon className="size-4 shrink-0 text-fd-muted-foreground" />
        <span className="flex-1 truncate text-sm text-fd-muted-foreground">
          Search the workshops
        </span>
        {enabled && (
          <span className="flex shrink-0 gap-1">
            {hotKey.map((key, index) => (
              <kbd
                key={index}
                className="rounded-md border bg-fd-background px-1.5 py-0.5 font-sans text-[11px] text-fd-muted-foreground"
              >
                {key.display}
              </kbd>
            ))}
          </span>
        )}
      </button>

      <div className="flex flex-wrap items-center gap-1.5 border-b px-3 py-2.5">
        {groups.map((group) => {
          const isActive = group.key === active

          return (
            <button
              key={group.key}
              type="button"
              onClick={() => setActive(group.key)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring ${
                isActive
                  ? 'bg-fd-foreground/10 text-fd-foreground'
                  : 'text-fd-muted-foreground hover:bg-fd-accent/40 hover:text-fd-foreground'
              }`}
            >
              {group.label}
              <span className="tabular-nums opacity-60">{group.count}</span>
            </button>
          )
        })}
      </div>

      <div className="px-2 pt-2 pb-2.5">
        <p className="px-2 pb-1 text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
          Start here
        </p>

        <ul>
          {visibleLinks.map((link) => (
            <li key={link.url}>
              <Link
                href={link.url}
                className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-fd-accent/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fd-ring"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-fd-background text-fd-muted-foreground">
                  <FileTextIcon className="size-4" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{link.name}</span>
                <span className="shrink-0 text-xs text-fd-muted-foreground">{link.group}</span>
                <ArrowRightIcon className="size-3.5 shrink-0 -translate-x-1 text-fd-muted-foreground opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
