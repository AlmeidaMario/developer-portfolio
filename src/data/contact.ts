// FR-5: raw contact destinations, not translated (a URL/address is the same
// regardless of locale — only the visible label/action text is translated,
// via the `contact.*` keys in src/i18n/ui.ts).
// Placeholder values — replace with the real address/handles before launch.
export const contactLinks = [
  {
    id: 'email',
    href: 'mailto:seuemail@example.com',
    display: 'seuemail@example.com',
    external: false,
    icon: 'email',
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/seu-usuario',
    display: 'linkedin.com/in/seu-usuario',
    external: true,
    icon: 'linkedin',
  },
  {
    id: 'github',
    href: 'https://github.com/seu-usuario',
    display: 'github.com/seu-usuario',
    external: true,
    icon: 'github',
  },
  {
    id: 'whatsapp',
    href: 'https://wa.me/5511999999999',
    display: '+55 11 99999-9999',
    external: true,
    icon: 'whatsapp',
  },
] as const satisfies ReadonlyArray<{
  id: string;
  href: string;
  display: string;
  external: boolean;
  icon: 'email' | 'linkedin' | 'github' | 'whatsapp';
}>;

export type ContactLink = (typeof contactLinks)[number];
