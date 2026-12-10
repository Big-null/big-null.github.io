import type { Metadata } from 'next'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { HomePage } from '@/components/home-page'
import { homeLayoutOptions } from '@/lib/layout-options'
import { siteDescription, siteName } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: siteName },
  description: siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: '/',
    siteName,
    locale: 'en_GB',
    type: 'website',
  },
}

export default function Home() {
  return (
    <HomeLayout {...homeLayoutOptions}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fd-primary focus:px-3 focus:py-2 focus:text-sm focus:text-fd-primary-foreground"
      >
        Skip to content
      </a>
      <HomePage />
    </HomeLayout>
  )
}
