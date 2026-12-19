import { type CollectionEntry, getCollection } from 'astro:content';
import { isVisibleInListing, sortByRecency } from './listing';
import { readingTime } from './reading-time';

export type ListableCollection = 'posts' | 'inbox';

export interface PostListItem {
  href: string;
  title: string;
  pubDate: Date;
  /**
   * Last revision, when an author stamped one. Listings order and label by this
   * in preference to pubDate (see `sortByRecency`).
   */
  updatedDate?: Date;
  /** Short description shown under the title in listings. */
  description?: string;
  /** Topical tags from frontmatter. */
  tags?: string[];
  /** Estimated reading time. */
  readingMinutes?: number;
  /** Optional source label shown in mixed lists (e.g. the archive). */
  label?: string;
}

export const COLLECTION_LABELS: Record<ListableCollection, string> = {
  posts: 'Posts',
  inbox: 'Inbox',
};

// Timeline scope: home Recent, archive, tags, and RSS contain posts only.
// Inbox is publicly searchable and linked in the footer, but is not a timeline collection.
// Labs are standalone tools and do not appear on these browsing surfaces.
export const COLLECTION_ORDER: ListableCollection[] = ['posts'];

// Public search and production CMD+K share this scope.
export const SEARCHABLE_COLLECTIONS: ListableCollection[] = ['posts', 'inbox'];

function entryBody(entry: CollectionEntry<ListableCollection>): string {
  return 'body' in entry && typeof entry.body === 'string' ? entry.body : '';
}

function entryToItem(
  collection: ListableCollection,
  entry: CollectionEntry<ListableCollection>,
): PostListItem {
  return {
    href: `/${collection}/${entry.id}/`,
    title: entry.data.title,
    pubDate: entry.data.pubDate,
    updatedDate: entry.data.updatedDate,
    description: entry.data.description,
    tags: entry.data.tags,
    readingMinutes: readingTime(entryBody(entry)).minutes,
  };
}

export async function getListItems(collection: ListableCollection): Promise<PostListItem[]> {
  const entries = await getCollection(collection, ({ data }) =>
    isVisibleInListing(data.draft, import.meta.env.DEV),
  );
  return sortByRecency(entries.map((entry) => entryToItem(collection, entry)));
}

async function getPublicItems(): Promise<PostListItem[]> {
  const collections = await Promise.all(
    COLLECTION_ORDER.map((c) =>
      getListItems(c).then((items) =>
        items.map((item) => ({ ...item, label: COLLECTION_LABELS[c] })),
      ),
    ),
  );
  return sortByRecency(collections.flat());
}

export async function getRecentAcrossCollections(limit: number): Promise<PostListItem[]> {
  return (await getPublicItems()).slice(0, limit).map(({ label: _label, ...item }) => item);
}

export async function getArchiveItems(): Promise<PostListItem[]> {
  return getPublicItems();
}

export interface TagCount {
  tag: string;
  count: number;
}

// Tags use the same posts-only scope as the archive. Production excludes drafts.
export async function getTagIndex(): Promise<TagCount[]> {
  const counts = new Map<string, number>();
  for (const item of await getPublicItems()) {
    for (const tag of item.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getItemsByTag(tag: string): Promise<PostListItem[]> {
  return (await getPublicItems()).filter((item) => (item.tags ?? []).includes(tag));
}

// KST formatting has no astro:content dependency, so it lives in ./kst and is
// re-exported here for existing callers (`formatDate` from './collections').
export { formatDate } from './kst';
