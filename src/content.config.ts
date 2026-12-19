import { defineCollection } from 'astro:content';
import { statSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { glob, type Loader } from 'astro/loaders';
import { baseFrontmatter, postSchema } from './content/schemas';
import { isLocalOnlyContent, LOCAL_ONLY_INBOX_GLOBS } from './lib/local-content';

function markdownLoader(folder: 'posts' | 'inbox'): Loader {
  const loader = glob({
    pattern:
      folder === 'inbox'
        ? ['**/*.md', ...LOCAL_ONLY_INBOX_GLOBS.map((pattern) => `!${pattern}`)]
        : '**/*.md',
    base: `./src/content/${folder}`,
  });
  return {
    ...loader,
    async load(context) {
      await loader.load(context);
      const root = fileURLToPath(context.config.root);
      const base = resolve(root, 'src/content', folder);
      // Astro's glob loader returns before pruning its store when no files
      // match. Moving the last document must also remove cached HTML entries.
      for (const [id, entry] of context.store.entries()) {
        const file = entry.filePath ? resolve(root, entry.filePath) : '';
        const filename = relative(base, file);
        if (
          !file ||
          filename === '..' ||
          filename.startsWith(`..${sep}`) ||
          isAbsolute(filename) ||
          !statSync(file, { throwIfNoEntry: false })?.isFile() ||
          isLocalOnlyContent(folder, filename)
        ) {
          context.store.delete(id);
        }
      }
    },
  };
}

export const collections = {
  posts: defineCollection({ loader: markdownLoader('posts'), schema: postSchema }),
  inbox: defineCollection({
    loader: markdownLoader('inbox'),
    schema: baseFrontmatter,
  }),
};

export { baseFrontmatter };
