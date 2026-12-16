import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import sidebars from './sidebars';

/** DRAFT=1: unfinished sections are left out and broken links only warn. */
const DRAFT = !!process.env.DRAFT;

const config: Config = {
  title: 'Access Self-Service Guide',
  tagline: 'How to request, approve and review access, and how to run Access Self-Service',
  favicon: 'img/favicon.svg',
  url: 'https://example.invalid',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: DRAFT ? 'warn' : 'throw',
  onBrokenAnchors: DRAFT ? 'warn' : 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: DRAFT ? 'warn' : 'throw', onBrokenMarkdownImages: DRAFT ? 'warn' : 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: '/',
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    navbar: {
      title: 'Access Self-Service Guide',
      logo: { alt: '', src: 'img/favicon.svg' },
      items: ([
        { type: 'docSidebar', sidebarId: 'userGuide', position: 'left', label: 'User guide' },
        { type: 'docSidebar', sidebarId: 'adminGuide', position: 'left', label: 'Admin guide' },
        { type: 'docSidebar', sidebarId: 'reference', position: 'left', label: 'Reference' },
        { type: 'docSidebar', sidebarId: 'demo', position: 'right', label: 'Using the demo' },
      ] as const).filter((i) => i.sidebarId in sidebars),
    },
    footer: {
      style: 'light',
      copyright: 'Access Self-Service user and admin guide. All people and data shown are fictional.',
    },
    docs: { sidebar: { hideable: true } },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  } satisfies Preset.ThemeConfig,
};

export default config;
