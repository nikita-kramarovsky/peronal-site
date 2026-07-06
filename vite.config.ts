import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
import svgr from 'vite-plugin-svgr'
// Loads vite-react-ssg's `declare module 'vite'` augmentation so `ssgOptions`
// is a known config key here.
import type { ViteReactSSGOptions } from 'vite-react-ssg'

// vite-react-ssg prerender options: emit /route/index.html per route so
// every path resolves to a real HTML file on any static host.
const ssgOptions: ViteReactSSGOptions = {
  dirStyle: 'nested',
}

// https://vite.dev/config/
export default defineConfig({
  ssgOptions,
  plugins: [
    react(),
    svgr(),
    mdx({
      providerImportSource: '@mdx-js/react',
      remarkPlugins: [
        remarkGfm,
        remarkFrontmatter,
        [remarkMdxFrontmatter, { name: 'frontmatter' }]
      ],
      rehypePlugins: [],
    })
  ],
})
