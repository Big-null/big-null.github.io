import { copyrightYear } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t px-6 py-6 text-center text-sm text-fd-muted-foreground">
      Copyright © {copyrightYear} Big null
    </footer>
  )
}
