// NFR-3: site-wide SEO/Open Graph defaults, consumed by BaseLayout so every
// page gets valid meta tags even before it sets a page-specific description.
// `url` is a placeholder until the site is deployed — update it to the
// assigned *.vercel.app URL or custom domain once live, see DEPLOYMENT.md.
export const siteConfig = {
  name: 'Seu Nome — Portfólio',
  url: 'https://example.com',
  defaultOgImage: '/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
} as const;
