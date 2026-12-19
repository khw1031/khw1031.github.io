import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import matter from 'gray-matter';
import { rehypePlugins, remarkPlugins, shikiConfig } from './src/lib/markdown-plugins.ts';

function* walkMarkdown(dir) {
  // A collection directory disappears from the working tree once its last entry
  // is moved out (git does not track empty directories), so a live collection can
  // legitimately have no directory at all. Treat that as zero entries, not a crash.
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walkMarkdown(full);
    } else if (extname(entry.name) === '.md') {
      yield full;
    }
  }
}

// Sitemap sees URLs only, so gather draft routes for the public collections.
function draftPagePaths() {
  const paths = new Set();
  for (const base of ['posts', 'inbox']) {
    const root = `src/content/${base}`;
    for (const file of walkMarkdown(root)) {
      const { data } = matter(readFileSync(file, 'utf-8'));
      if (data.draft) {
        const id = relative(root, file).replace(/\.md$/, '');
        paths.add(`/${base}/${id}/`);
      }
    }
  }
  return paths;
}

const DRAFT_PATHS = draftPagePaths();

export default defineConfig({
  site: 'https://khw1031.github.io',
  trailingSlash: 'always',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !DRAFT_PATHS.has(path);
      },
    }),
  ],
  markdown: {
    processor: unified({ remarkPlugins, rehypePlugins }),
    // Keep the default 'math' exclusion and add 'mermaid' so Shiki skips
    // ```mermaid blocks, leaving them to rehype-mermaid (markdown-plugins.ts).
    syntaxHighlight: { type: 'shiki', excludeLangs: ['math', 'mermaid'] },
    shikiConfig,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['hyunwoo-macbookpro.taild4a895.ts.net'],
      fs: {
        // Setting deny replaces Vite's defaults, so they are repeated here
        // (vite 8.1.5) before the repository's private originals.
        deny: [
          '.env',
          '.env.*',
          '*.{crt,pem,key,p12,pfx,cer,der}',
          '.npmrc',
          '.yarnrc.yml',
          '**/.git/**',
          `${fileURLToPath(new URL('./private', import.meta.url))}/**`,
        ],
      },
    },
  },
});
