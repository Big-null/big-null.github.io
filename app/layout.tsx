import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { RootProvider } from 'fumadocs-ui/provider/next'
import { siteDescription, siteName, siteUrl } from '@/lib/site'
import './global.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  icons: { icon: '/logo.png' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider
          search={{ options: { type: 'static', api: '/search-index.json' } }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
