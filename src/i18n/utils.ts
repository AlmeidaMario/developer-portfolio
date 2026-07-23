import { defaultLang, ui, type UIKey, type UILang } from './ui';

export function getLangFromUrl(url: URL): UILang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang && maybeLang in ui) return maybeLang as UILang;
  return defaultLang;
}

export function useTranslations(lang: UILang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

// Strips a leading locale segment (e.g. "/en/projetos" -> "/projetos") so a
// path can be re-prefixed for a different locale while preserving the section.
export function stripLocaleFromPath(pathname: string): string {
  const segments = pathname.split('/');
  const maybeLang = segments[1];
  if (maybeLang && maybeLang in ui) {
    segments.splice(1, 1);
  }
  const rest = segments.join('/');
  return rest === '' ? '/' : rest;
}
