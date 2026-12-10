import { DocsPage } from 'fumadocs-ui/layouts/docs/page'
import { notFound } from 'next/navigation'
import { DocContent } from '@/components/doc-content'
import { SiteFooter } from '@/components/site-footer'
import { getPageMetadata } from '@/lib/site'
import { source } from '@/lib/source'

type Props = { params: Promise<{ slug: string[] }> }

export function generateStaticParams() {
  return source.generateParams().filter(({ slug }) => slug.length > 0)
}

export const dynamicParams = false

async function getDoc({ params }: Props) {
  const page = source.getPage((await params).slug)
  if (!page) notFound()
  return page
}

export async function generateMetadata(props: Props) {
  return getPageMetadata(await getDoc(props))
}

export default async function DocumentationPage(props: Props) {
  const page = await getDoc(props)

  return (
    <DocsPage toc={page.data.toc} footer={{ children: <SiteFooter /> }}>
      <DocContent page={page} />
    </DocsPage>
  )
}
