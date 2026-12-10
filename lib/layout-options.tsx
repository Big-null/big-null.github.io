import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import Image from 'next/image'
import { siteName } from './site'

export const layoutOptions: BaseLayoutProps = {
  nav: {
    title: (
      <>
        <Image src="/logo.png" alt="" width={35} height={35} />
        <span>{siteName}</span>
      </>
    ),
    url: '/',
  },
  githubUrl: 'https://github.com/Big-null/big-null.github.io',
}

export const homeLayoutOptions: BaseLayoutProps = {
  ...layoutOptions,
  links: [
    { text: 'Life Is Possible Workshop', url: '/lifeIsPossible/overall' },
    { text: 'Generative AI', url: '/genAI' },
  ],
}
