import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { defaultLang, type UILang } from '../i18n/ui';

/**
 * AD-2 fallback: resolves the single entry of `collection` grouped under
 * `groupId` for `lang`, falling back to `defaultLang` when that language's
 * mirror file doesn't exist yet, so a missing translation never breaks
 * navigation (FR-2/FR-6).
 */
export async function getEntryWithFallback<C extends CollectionKey>(
  collection: C,
  groupId: string,
  lang: UILang,
): Promise<CollectionEntry<C> | undefined> {
  const entries = await getCollection(
    collection,
    (entry) => entry.data.groupId === groupId,
  );

  return (
    entries.find((entry) => entry.data.lang === lang) ??
    entries.find((entry) => entry.data.lang === defaultLang)
  );
}
