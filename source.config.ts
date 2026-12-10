import { defineConfig } from 'fumadocs-mdx/config'
import rehypeRaw from 'rehype-raw'

export default defineConfig({
  mdxOptions: {
    remarkImageOptions: { external: false },
    rehypePlugins: [
      [
        rehypeRaw,
        {
          passThrough: [
            'mdxFlowExpression',
            'mdxJsxFlowElement',
            'mdxJsxTextElement',
            'mdxTextExpression',
            'mdxjsEsm',
          ],
        },
      ],
    ],
  },
})
