import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type UILang } from '../i18n/ui';

export type ProjectEntry = CollectionEntry<'projects'>;

// AD-2: each project is mirrored per language under a shared `groupId`. When a
// translation is missing for the requested language, fall back to the default
// language (and finally to whatever version exists) so a project never drops
// out of the listing just because one mirror hasn't been written yet.
export async function getLocalizedProjects(lang: UILang): Promise<ProjectEntry[]> {
  const allProjects = await getCollection('projects');

  const byGroup = new Map<string, ProjectEntry[]>();
  for (const entry of allProjects) {
    const group = byGroup.get(entry.data.groupId) ?? [];
    group.push(entry);
    byGroup.set(entry.data.groupId, group);
  }

  const localized: ProjectEntry[] = [];
  for (const versions of byGroup.values()) {
    const match =
      versions.find((entry) => entry.data.lang === lang) ??
      versions.find((entry) => entry.data.lang === defaultLang) ??
      versions[0];
    if (match) localized.push(match);
  }

  return localized.sort(compareProjects);
}

// FR-3: projects are ordered by an explicit `order` field first (ascending,
// undefined sorts last), then by `date` (newest first), then by title as a
// stable tie-breaker.
function compareProjects(a: ProjectEntry, b: ProjectEntry): number {
  const orderA = a.data.order ?? Number.POSITIVE_INFINITY;
  const orderB = b.data.order ?? Number.POSITIVE_INFINITY;
  if (orderA !== orderB) return orderA - orderB;

  const dateA = a.data.date?.getTime() ?? 0;
  const dateB = b.data.date?.getTime() ?? 0;
  if (dateA !== dateB) return dateB - dateA;

  return a.data.title.localeCompare(b.data.title);
}
