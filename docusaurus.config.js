// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ExCITE',
  tagline: "Educators' Clinical Informatics Training Environment",
  favicon: 'img/favicon.svg',

  url: 'https://excite-informatics-platform.github.io',
  baseUrl: '/',
  organizationName: 'ExCITE-Informatics-Platform',
  projectName: 'excite-informatics-platform.github.io',
  trailingSlash: false,

  // Synced module docs carry relative links into their own repos; warn, don't fail.
  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',

  markdown: {
    format: 'detect', // .md is CommonMark (repo docs), .mdx is MDX (site pages)
    hooks: { onBrokenMarkdownLinks: 'warn', onBrokenMarkdownImages: 'warn' },
  },

  customFields: {
    // Set these when hosted demo instances exist; the Demo page reads them.
    demo: { wintehr: null, atlas: null },
    orgUrl: 'https://github.com/ExCITE-Informatics-Platform',
  },

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap',
  ],

  plugins: ['./plugins/marketplace'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          editUrl: undefined, // module docs are edited in their own repos
        },
        blog: {
          routeBasePath: 'news',
          blogTitle: 'News',
          blogDescription: 'Releases, conference appearances, new institutions and new marketplace listings.',
          showReadingTime: false,
          feedOptions: { type: ['rss', 'atom'], title: 'ExCITE news' },
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { respectPrefersColorScheme: true },
      image: 'img/screenshots/clinical-workspace.jpg',
      navbar: {
        title: 'ExCITE',
        items: [
          { to: '/platform', label: 'Platform', position: 'left' },
          { to: '/marketplace', label: 'Marketplace', position: 'left' },
          { to: '/docs', label: 'Docs', position: 'left' },
          { to: '/demo', label: 'Demo', position: 'left' },
          {
            label: 'Community',
            position: 'left',
            items: [
              { to: '/projects', label: 'Projects & needs' },
              { to: '/news', label: 'News' },
              { to: '/about', label: 'About' },
              { to: '/about/team', label: 'Team & contributors' },
              { to: '/about/support', label: 'Support the project' },
            ],
          },
          { href: 'https://github.com/ExCITE-Informatics-Platform', label: 'GitHub', position: 'right' },
          { to: '/docs/platform/deployment', label: 'Deploy', position: 'right', className: 'navbar__cta' },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Platform',
            items: [
              { label: 'WintEHR', href: 'https://github.com/ExCITE-Informatics-Platform/WintEHR' },
              { label: 'Broadsea', href: 'https://github.com/ExCITE-Informatics-Platform/Broadsea' },
              { label: 'JupyterHubClassroom', href: 'https://github.com/ExCITE-Informatics-Platform/JupyterHubClassroom' },
              { label: 'InformaticsClassroom', href: 'https://github.com/ExCITE-Informatics-Platform/InformaticsClassroom' },
              { label: 'InformaticsCourses', href: 'https://github.com/ExCITE-Informatics-Platform/InformaticsCourses' },
            ],
          },
          {
            title: 'Site',
            items: [
              { label: 'Marketplace', to: '/marketplace' },
              { label: 'Submit an extension', to: '/marketplace/submit' },
              { label: 'Docs', to: '/docs' },
              { label: 'News (RSS)', href: 'pathname:///news/rss.xml' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'Projects & needs', to: '/projects' },
              { label: 'About', to: '/about' },
              { label: 'Support', to: '/about/support' },
              { label: 'GitHub organisation', href: 'https://github.com/ExCITE-Informatics-Platform' },
            ],
          },
        ],
        copyright: `ExCITE — Educators' Clinical Informatics Training Environment. Started at Johns Hopkins University. ExCITE-authored modules are Apache 2.0; OHDSI, HAPI FHIR, Jupyter and Synthea under their own licences. Synthetic data only.`,
      },
      prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'json', 'yaml', 'python'] },
    }),
};

module.exports = config;
