// @ts-check
import { defineConfig } from 'astro/config';
import { siteConfig } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  // NFR-3: required for Astro.site, used to build absolute canonical/OG URLs.
  // Placeholder until the custom domain is live (AD-5/T008).
  site: siteConfig.url,
  // AD-3: PT is the default locale served with no prefix; EN routes are
  // generated statically under the same slugs, prefixed with /en.
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
