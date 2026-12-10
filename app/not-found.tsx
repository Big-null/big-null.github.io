import { HomeLayout } from 'fumadocs-ui/layouts/home'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { homeLayoutOptions } from '@/lib/layout-options'

export default function NotFound() {
  return (
    <HomeLayout {...homeLayoutOptions}>
      <div className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <h1 className="mb-3 text-3xl font-semibold">Page not found</h1>
        <Link href="/" className="text-fd-primary underline">
          Back to Big Null
        </Link>
      </div>
      <SiteFooter />
    </HomeLayout>
  )
}
