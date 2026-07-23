// AD-3: UI chrome (nav labels, language selector) is translated from this
// dictionary, separate from the Markdown content collections in src/content/.
export const defaultLang = 'pt';

export const languages = {
  pt: 'Português',
  en: 'English',
} as const;

export const ui = {
  pt: {
    'nav.home': 'Início',
    'nav.about': 'Sobre mim',
    'nav.projects': 'Projetos',
    'nav.skills': 'Skills',
    'nav.contact': 'Contato',
    'lang.select': 'Idioma',
    'projects.repo': 'Repositório',
    'projects.demo': 'Demo',
    'projects.stack': 'Stack',
    'projects.empty': 'Nenhum projeto publicado ainda.',
    'a11y.skipToContent': 'Pular para o conteúdo',
    'a11y.opensNewTab': '(abre em nova aba)',
    'seo.defaultDescription':
      'Portfólio de desenvolvedor de software: projetos, skills técnicas e formas de contato.',
    'contact.heading': 'Vamos conversar?',
    'contact.subtitle':
      'Prefiro contato direto — escolha o canal mais conveniente para você. Sem formulários, sem intermediários.',
    'contact.description':
      'Entre em contato diretamente por e-mail, LinkedIn, GitHub ou WhatsApp.',
    'contact.email.label': 'E-mail',
    'contact.email.action': 'Enviar e-mail para',
    'contact.linkedin.label': 'LinkedIn',
    'contact.linkedin.action': 'Ver perfil no LinkedIn',
    'contact.github.label': 'GitHub',
    'contact.github.action': 'Ver perfil no GitHub',
    'contact.whatsapp.label': 'WhatsApp',
    'contact.whatsapp.action': 'Conversar no WhatsApp',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About me',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'lang.select': 'Language',
    'projects.repo': 'Repository',
    'projects.demo': 'Demo',
    'projects.stack': 'Stack',
    'projects.empty': 'No projects published yet.',
    'a11y.skipToContent': 'Skip to content',
    'a11y.opensNewTab': '(opens in new tab)',
    'seo.defaultDescription':
      'Software developer portfolio: projects, technical skills, and ways to get in touch.',
    'contact.heading': "Let's talk",
    'contact.subtitle':
      "I prefer direct contact — pick whichever channel works best for you. No forms, no middlemen.",
    'contact.description':
      'Get in touch directly by email, LinkedIn, GitHub, or WhatsApp.',
    'contact.email.label': 'Email',
    'contact.email.action': 'Send an email to',
    'contact.linkedin.label': 'LinkedIn',
    'contact.linkedin.action': 'View LinkedIn profile',
    'contact.github.label': 'GitHub',
    'contact.github.action': 'View GitHub profile',
    'contact.whatsapp.label': 'WhatsApp',
    'contact.whatsapp.action': 'Chat on WhatsApp',
  },
} as const;

export type UILang = keyof typeof ui;
export type UIKey = keyof (typeof ui)[typeof defaultLang];

// AD-3: English routes keep the PT slug, just prefixed with /en (e.g.
// /en/projetos), so a single path list drives both locales' nav links.
export const routes = [
  { key: 'nav.home', path: '' },
  { key: 'nav.about', path: 'sobre' },
  { key: 'nav.projects', path: 'projetos' },
  { key: 'nav.skills', path: 'skills' },
  { key: 'nav.contact', path: 'contato' },
] as const satisfies ReadonlyArray<{ key: UIKey; path: string }>;
