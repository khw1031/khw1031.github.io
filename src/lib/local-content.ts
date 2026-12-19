import { matchesGlob } from 'node:path';

// These inbox drafts are local-only, matching the exclusions in .gitignore.
export const LOCAL_ONLY_INBOX_GLOBS = ['2026-h1-kpi.md', '2026-h1-self-review*.md'];

export function isLocalOnlyContent(collection: string, filename: string): boolean {
  return (
    collection === 'inbox' && LOCAL_ONLY_INBOX_GLOBS.some((glob) => matchesGlob(filename, glob))
  );
}
