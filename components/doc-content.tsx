import type { InferPageType } from 'fumadocs-core/source'
import mdxComponents, { createRelativeLink } from 'fumadocs-ui/mdx'
import { DocsBody } from 'fumadocs-ui/layouts/docs/page'
import { source } from '@/lib/source'

export function DocContent({ page }: { page: InferPageType<typeof source> }) {
  const Body = page.data.body

  return (
    <DocsBody>
      <Body
        components={{ ...mdxComponents, a: createRelativeLink(source, page) }}
      />
    </DocsBody>
  )
}
