import Link from 'next/link'
import type { ComponentType, SVGProps } from 'react'
import { HeroBrowser } from '@/components/hero-browser'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CompassIcon,
  FileTextIcon,
  GitHubIcon,
  GlobeIcon,
  GraduationCapIcon,
  ListIcon,
  SearchIcon,
  UsersIcon,
} from '@/components/icons'
import { copyrightYear } from '@/lib/site'
import {
  getTotalPageCount,
  getWorkshopPageCount,
  getWorkshopQuickLinks,
  githubOrgUrl,
  siteRepoUrl,
  workshops,
  type Workshop,
  type WorkshopFactIcon,
} from '@/lib/workshops'

const container = 'mx-auto w-full max-w-5xl px-4 sm:px-6'
const sectionSpacing = 'px-4 py-16 sm:px-6 sm:py-20'
const heading = 'text-2xl font-semibold tracking-tight sm:text-3xl'
const buttonBase =
  'inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring active:translate-y-px sm:w-auto motion-reduce:transition-none motion-reduce:active:translate-y-0'
const primaryButton = `${buttonBase} bg-fd-primary text-fd-primary-foreground hover:bg-fd-primary/85`
const secondaryButton = `${buttonBase} border bg-fd-background hover:bg-fd-accent hover:text-fd-accent-foreground`

const factIcons: Record<WorkshopFactIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  level: GraduationCapIcon,
  audience: UsersIcon,
  language: GlobeIcon,
  pages: FileTextIcon,
}

function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const facts = [
    ...workshop.facts,
    {
      icon: 'pages' as const,
      label: 'Contents',
      value: `${getWorkshopPageCount(workshop)} pages`,
    },
  ]

  return (
    <article className="group relative flex flex-col rounded-xl border bg-fd-background p-6 transition duration-200 hover:-translate-y-0.5 hover:border-fd-foreground/30 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-fd-muted-foreground uppercase">
        <BookOpenIcon className="size-4" />
        {workshop.eyebrow}
      </p>

      <h3 className="mt-3 text-xl font-semibold tracking-tight">
        <Link
          href={workshop.startUrl}
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-ring after:absolute after:inset-0 after:rounded-xl"
        >
          {workshop.title}
        </Link>
      </h3>

      {workshop.nativeTitle && (
        <p className="mt-1 text-sm text-fd-muted-foreground" lang="zh-Hant">
          {workshop.nativeTitle}
        </p>
      )}

      <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{workshop.summary}</p>

      <dl className="mt-5 grid gap-2.5 text-sm">
        {facts.map((fact) => {
          const Icon = factIcons[fact.icon]

          return (
            <div key={fact.label} className="flex gap-3">
              <dt className="flex w-28 shrink-0 items-center gap-2 text-fd-muted-foreground">
                <Icon className="size-4 shrink-0" />
                {fact.label}
              </dt>
              <dd className="min-w-0">{fact.value}</dd>
            </div>
          )
        })}
      </dl>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center gap-x-5 border-t pt-2 text-sm">
          <span className="inline-flex min-h-11 items-center gap-1.5 font-medium">
            Start reading
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </span>

          {workshop.links.map((link) =>
            link.external ? (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="relative z-10 inline-flex min-h-11 items-center gap-1 text-fd-muted-foreground underline-offset-4 transition-colors hover:text-fd-foreground hover:underline"
              >
                {link.label}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            ) : (
              <Link
                key={link.url}
                href={link.url}
                lang={link.lang}
                className="relative z-10 inline-flex min-h-11 items-center text-fd-muted-foreground underline-offset-4 transition-colors hover:text-fd-foreground hover:underline"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </article>
  )
}

const readingSteps = [
  {
    icon: CompassIcon,
    title: 'Start with the overview',
    text: 'Each workshop opens with a page covering its level, audience and goals.',
  },
  {
    icon: ListIcon,
    title: 'Read the lectures in order',
    text: 'Every lecture builds on the one before it, so follow the numbered order.',
  },
  {
    icon: SearchIcon,
    title: 'Search both workshops',
    text: 'Press Ctrl + K (or ⌘ + K on a Mac) to find a topic without browsing.',
  },
]

export function HomePage() {
  const totalPages = getTotalPageCount()

  const heroGroups = [
    { key: 'all', label: 'All', count: totalPages },
    ...workshops.map((workshop) => ({
      key: workshop.shortTitle,
      label: workshop.shortTitle,
      count: getWorkshopPageCount(workshop),
    })),
  ]

  const heroLinks = workshops.flatMap((workshop) =>
    getWorkshopQuickLinks(workshop).map((link) => ({ ...link, group: workshop.shortTitle })),
  )

  return (
    <>
      <section id="main-content" className="relative isolate overflow-hidden border-b">
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="home-enter mx-auto w-full max-w-4xl px-4 pt-16 pb-10 text-center sm:px-6 sm:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border bg-fd-card/60 px-3 py-1 text-xs font-medium text-fd-muted-foreground backdrop-blur">
            <span aria-hidden className="size-1.5 rounded-full bg-fd-success" />
            Open workshop materials
          </p>

          <h1 className="mt-7 text-4xl font-medium tracking-[-0.03em] text-balance sm:text-6xl">
            <span className="block">Coding and AI workshops</span>
            <span className="block text-fd-muted-foreground">for students and teachers</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-balance text-fd-muted-foreground sm:text-lg">
            Big Null publishes the notes, slides and code from its workshops. Read them in order,
            reuse them in your own classes, and state the source when you do.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#workshops" className={primaryButton}>
              Browse the workshops
              <ArrowDownIcon className="size-4" />
            </a>
            <a
              href={githubOrgUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={secondaryButton}
            >
              <GitHubIcon className="size-4" />
              Open the GitHub organisation
            </a>
          </div>

          <p className="mt-6 text-sm text-fd-muted-foreground">
            {workshops.length} workshops · {totalPages} pages · Free to reuse with attribution
          </p>
        </div>

        <div className="home-enter mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6 sm:pb-20">
          <HeroBrowser groups={heroGroups} links={heroLinks} />
        </div>
      </section>

      <section id="workshops" className={`scroll-mt-14 ${sectionSpacing}`}>
        <div className={container}>
          <div className="max-w-2xl">
            <h2 className={heading}>Workshops</h2>
            <p className="mt-2 text-fd-muted-foreground">
              Each workshop opens with an overview of its level, audience and goals.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {workshops.map((workshop) => (
              <WorkshopCard key={workshop.startUrl} workshop={workshop} />
            ))}
          </div>
        </div>
      </section>

      <section className={`border-t ${sectionSpacing}`}>
        <div className={container}>
          <h2 className={heading}>How to read these materials</h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {readingSteps.map((step) => (
              <div key={step.title}>
                <div className="flex size-9 items-center justify-center rounded-lg border bg-fd-card text-fd-muted-foreground">
                  <step.icon className="size-4" />
                </div>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="license" className={`border-t ${sectionSpacing}`}>
        <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>
          <div>
            <h2 className={heading}>License</h2>
            <p className="mt-2 text-fd-muted-foreground">
              All materials here may be used for education, profit or non-profit work. Please
              state the source when you reuse them.
            </p>
          </div>

          <pre className="rounded-lg border bg-fd-card p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words select-all">
            <code>
              Copyright © {copyrightYear} Big Null. All rights reserved.{'\n'}
              {githubOrgUrl}
            </code>
          </pre>
        </div>
      </section>

      <footer className="border-t px-4 py-8 sm:px-6">
        <div
          className={`${container} flex flex-col gap-2 text-sm text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>Copyright © {copyrightYear} Big Null</p>
          <ul className="flex flex-wrap gap-x-5">
            <li>
              <a
                href={siteRepoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-fd-foreground hover:underline"
              >
                Site repository
              </a>
            </li>
            <li>
              <a
                href={githubOrgUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-fd-foreground hover:underline"
              >
                GitHub organisation
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  )
}
