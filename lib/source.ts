import { loader } from 'fumadocs-core/source'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import { z } from 'zod'

const docs = defineDocs({
  dir: 'content',
  docs: {
    async: false,
    schema: pageSchema
      .extend({ sidebarTitle: z.string().optional() })
      .transform((data) => ({ ...data, seoTitle: data.title })),
  },
})

export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
  plugins: [
    {
      transformPageTree: {
        file(node, filePath) {
          if (!filePath) return node
          const file = this.storage.read(filePath)
          if (file?.format !== 'page' || !('sidebarTitle' in file.data))
            return node
          const title = file.data.sidebarTitle
          return typeof title === 'string' ? { ...node, name: title } : node
        },
      },
    },
  ],
})
