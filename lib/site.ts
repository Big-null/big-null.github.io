import type { Metadata } from 'next'
import type { InferPageType } from 'fumadocs-core/source'
import type { source } from './source'

export const siteName = 'Big Null'
export const siteUrl = process.env.SITE_URL || 'https://big-null.github.io'
export const siteDescription =
  'Coding and AI workshop materials from Big Null: lecture notes, slides and code, free to read and reuse with attribution.'
export const copyrightYear = new Date().getFullYear()

export function getPageMetadata(page: InferPageType<typeof source>): Metadata {
  const title = page.url === '/' ? undefined : page.data.seoTitle
  const description = page.data.description ?? siteName

  return {
    title: title || { absolute: siteName },
    description,
    alternates: { canonical: page.url },
    openGraph: {
      title: title ? `${title} | ${siteName}` : siteName,
      description,
      url: page.url,
      siteName,
      locale: 'en_GB',
      type: 'website',
    },
  }
}
