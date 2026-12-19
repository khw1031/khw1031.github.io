/** Drafts are author-visible in development but remain absent from production listings. */
export function isVisibleInListing(draft: boolean, isDevelopment: boolean): boolean {
  return isDevelopment || !draft;
}

/** A document's position on the listing timeline. */
export interface Dated {
  pubDate: Date;
  /** Absent until an author stamps a revision. */
  updatedDate?: Date;
}

/**
 * The date a listing orders and labels by: when the document last changed.
 *
 * `updatedDate` wins whenever it is present, even if it precedes `pubDate` —
 * the field is hand-authored, so surfacing a wrong value where an author can
 * see it beats silently picking the later of the two.
 */
export function listingDate(item: Dated): Date {
  return item.updatedDate ?? item.pubDate;
}

/**
 * Newest-changed first. Ties keep input order (`Array.prototype.sort` is
 * stable), so same-date entries keep their original order.
 *
 * Returns a new array; callers pass shared item lists around.
 *
 * NOT used by RSS: a feed item publishes `pubDate` as its own date, so ordering
 * the feed by `updatedDate` would contradict the dates it emits. Reflecting
 * revisions in the feed needs a date field change, which is a separate call.
 */
export function sortByRecency<T extends Dated>(items: T[]): T[] {
  return [...items].sort((a, b) => listingDate(b).valueOf() - listingDate(a).valueOf());
}
