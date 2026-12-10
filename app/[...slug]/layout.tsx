import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import type { ReactNode } from 'react'
import { layoutOptions } from '@/lib/layout-options'
import { source } from '@/lib/source'

export default function DocumentationLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <DocsLayout {...layoutOptions} tree={source.pageTree}>
      {children}
    </DocsLayout>
  )
}
