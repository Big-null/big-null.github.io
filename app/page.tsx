import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { notFound } from 'next/navigation'
import { DocContent } from '@/components/doc-content'
import { SiteFooter } from '@/components/site-footer'
import { layoutOptions } from '@/lib/layout-options'
import { getPageMetadata } from '@/lib/site'
import { source } from '@/lib/source'

function getHomePage() {
  const page = source.getPage([])
  if (!page) notFound()
  return page
}

export function generateMetadata() {
  return getPageMetadata(getHomePage())
}

export default function HomePage() {
  return (
    <HomeLayout {...layoutOptions}>
      <article className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
        <DocContent page={getHomePage()} />
      </article>
      <SiteFooter />
    </HomeLayout>
  )
}
