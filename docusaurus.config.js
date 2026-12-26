// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion
import { themes } from "prism-react-renderer";

const lightTheme = {
  ...themes.github,
  styles: [
    ...themes.github.styles,
    { languages: ['diff'], types: ['deleted'], style: { color: '#b4232a' } },
    { languages: ['diff'], types: ['inserted'], style: { color: '#137333' } },
  ],
};
const darkTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Candide',
  tagline: 'Ethereum Account Abstraction developer tools for building Smart Accounts',
  url: 'https://docs.candide.dev',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Candide Labs', // Usually your GitHub org/user name.
  projectName: 'dev-docs', // Usually your repo name.

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  future: {
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: false,
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    '@saucelabs/theme-github-codeblock',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: false,
        indexDocs: true,
        indexPages: false,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          // editUrl: 'https://github.com/candidelabs/developer-docs/edit/main/website',
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@fontsource/inter/400.css'),
            require.resolve('@fontsource/inter/500.css'),
            require.resolve('@fontsource/inter/600.css'),
            require.resolve('@fontsource/inter/700.css'),
            require.resolve('@fontsource/inter/800.css'),
            require.resolve('./src/css/custom.css'),
          ],
        },
      }),
    ],
  ],

  plugins: [
    async function myPlugin(context, options) {
      return {
        name: "docusaurus-tailwindcss",
        configurePostCss(postcssOptions) {
          // Appends TailwindCSS and AutoPrefixer.
          postcssOptions.plugins.push(require("@tailwindcss/postcss"));
          postcssOptions.plugins.push(require("autoprefixer"));
          return postcssOptions;
        },
      };
    },
    [
      '@docusaurus/plugin-content-blog',
      {
        /**
         * Required for any multi-instance plugin
         */
        id: 'blog',
        /**
         * URL route for the blog section of your site.
         * *DO NOT* include a trailing slash.
         */
        routeBasePath: 'blog',
        showReadingTime: true,
        postsPerPage: 3,
        blogTitle: 'Releases',
        blogDescription: 'Candide Releases',
        /**
         * Path to data on filesystem relative to site dir.
         */
        path: 'blog',
      },
    ],
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        siteTitle: 'Candide',
        siteDescription: 'Developer tools for smart accounts, gas sponsorship, and cross-chain deposits on Ethereum and EVM chains',
        optionalLinks: [
          { title: 'AbstractionKit: product page', url: 'https://www.candide.dev/sdk', description: 'TypeScript SDK for smart accounts' },
          { title: 'InstaGas: product page', url: 'https://www.candide.dev/instagas', description: 'Gas sponsorship and stablecoin gas payments' },
          { title: 'Voltaire Bundler: product page', url: 'https://www.candide.dev/bundler', description: 'ERC-4337 and EIP-7702 bundler' },
          { title: 'Forwarding Address: product page', url: 'https://www.candide.dev/forwarding-address', description: 'One deposit address per user for cross-chain deposits' },
          { title: 'Safe Account Recovery: product page', url: 'https://www.candide.dev/safe-account-recovery', description: 'Account recovery with guardians, email, and SMS' },
          { title: 'Smart Wallets: product page', url: 'https://www.candide.dev/wallet', description: 'Smart wallet infrastructure' },
          { title: 'Pricing', url: 'https://www.candide.dev/pricing', description: 'Plans, prices, and allowances' },
          { title: 'Candide website: llms.txt', url: 'https://www.candide.dev/llms.txt', description: 'Company, products, and customers' },
        ],
        content: {
          enableLlmsFullTxt: true,  // Generate llms-full.txt with full page content
          relativePaths: false,  // Use absolute URLs instead of relative paths
          includeBlog: false,    // Already false by default
          includePages: false,   // Exclude tag/other pages
          includeGeneratedIndex: false,  // Exclude auto-generated index pages
          excludeRoutes: [
            '/tags',           // Exclude tags index
            '/tags/**',        // Exclude all tag pages
          ]
        }
      }
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/wallet/guides/magic/',
            to: '/wallet/guides/authentication/',
          },
          {
            from: '/wallet/guides/turnkey/',
            to: '/wallet/guides/authentication/',
          },
          {
            from: '/wallet/atelier-intro/',
            to: '/',
          },
          {
            from: '/wallet/intro/',
            to: '/',
          },
          {
            from: '/wallet/guides/recovery-with-google-using-lit/',
            to: '/wallet/plugins/add-candide-guardian/',
          },
          {
            from: '/wallet/paymaster/rpc-methods-v2/',
            to: '/wallet/paymaster/rpc-methods/',
          },
          {
            from: '/wallet/bundler/rpc-endpoints/',
            to: '/wallet/api/supported-networks/',
          },
          {
            from: '/wallet/bundler/public-endpoints/',
            to: '/wallet/api/public-endpoints/',
          },
          {
            from: '/account-abstraction/research/multichain-deposit-address/',
            to: '/forwarding-address/overview/',
          },
          {
            from: '/account-abstraction/research/forwarding-address-api/',
            to: '/forwarding-address/api-reference/',
          },
          {
            from: '/account-abstraction/research/forwarding-address-guide/',
            to: '/forwarding-address/integration-guide/',
          },
          {
            from: '/account-abstraction/research/safe-unified-account/',
            to: '/wallet/guides/chain-abstraction-overview/',
          },
          {
            from: '/account-abstraction/research/safe-unified-account-getting-started/',
            to: '/wallet/guides/chain-abstraction-getting-started/',
          },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      image: 'img/posters/atelier-meta.png',
      metadata: [{
        name:
          'twitter:card',
        content:
          'summary_large_image',
      },
      {
        name: 'keywords',
        content:
          'account abstraction, erc-4337, bundler, paymaster, Smart Wallet, gas sponsorship',
      },
      ],
      navbar: {
        title: 'Candide',
        logo: {
          alt: 'Candide logo',
          src: 'img/logo-dark.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'walletSideBar',
            position: 'left',
            label: 'Smart Accounts',
          },
          {
            type: 'docSidebar',
            sidebarId: 'gasSideBar',
            position: 'left',
            label: 'Gas',
          },
          {
            type: 'docSidebar',
            sidebarId: 'pluginsSideBar',
            position: 'left',
            label: 'Safe Account Plugins',
          },
          {
            type: 'docSidebar',
            sidebarId: 'forwardingAddressSideBar',
            position: 'left',
            label: 'Forwarding Address',
            className: 'navbar-badge-new',
          },
          {
            type: 'docSidebar',
            sidebarId: 'infraSideBar',
            position: 'left',
            label: 'API',
          },
          {
            to: 'https://dashboard.candide.dev',
            position: 'right',
            label: 'Dashboard↗',
          },
          {
            label: 'Company',
            position: 'right',
            items: [
              { to: 'https://www.candide.dev/pricing', label: 'Pricing↗' },
              { to: 'https://www.candide.dev/blog', label: 'Blog↗' },
              { to: 'https://t.me/heymarcopolo', label: 'Contact Us↗' },
            ],
          },
          {
            to: '/blog',
            position: 'right',
            label: 'Releases',
          },
          {
            href: 'https://github.com/candidelabs/',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
          {
            href: 'https://discord.gg/8q2H6BEJuf',
            position: 'right',
            className: 'header-discord-link',
            'aria-label': 'Discord server',
          },
        ],
      },
      footer: {
        links: [
          {
            title: 'Products',
            items: [
              { label: 'AbstractionKit', href: 'https://www.candide.dev/sdk' },
              { label: 'InstaGas', href: 'https://www.candide.dev/instagas' },
              { label: 'Voltaire Bundler', href: 'https://www.candide.dev/bundler' },
              { label: 'Forwarding Address', href: 'https://www.candide.dev/forwarding-address' },
              { label: 'Safe Account Recovery', href: 'https://www.candide.dev/safe-account-recovery' },
              { label: 'Smart Wallets', href: 'https://www.candide.dev/wallet' },
              { label: 'Pricing', href: 'https://www.candide.dev/pricing' },
            ],
          },
          {
            "title": "Open Source",
            "items": [
              {
                "label": "AbstractionKit",
                "href": "https://github.com/candidelabs/abstractionkit"
              },
              {
                "label": "Voltaire Bundler",
                "href": "https://github.com/candidelabs/voltaire"
              },
              {
                "label": "Smart Contracts",
                "href": "https://github.com/candidelabs/candide-contracts"
              },
            ],
          },
          {
            "title": "Contact & Support",
            "items": [
              {
                "label": "Discord",
                "href": "https://discord.gg/8q2H6BEJuf"
              },
              {
                "label": "Telegram",
                "href": "https://t.me/heymarcopolo"
              },
              {
                "label": "team@candidelabs.com",
                "href": "mailto:team@candidelabs.com"
              },
              {
                "label": "X (Twitter)",
                "href": "https://twitter.com/candidelabs"
              },
            ]
          },
          {
            title: 'Status',
            items: [
              {
                html: `
                  <a href="https://status.candide.dev/" target="_blank" rel="noopener noreferrer">
                    <img src="https://candide.openstatus.dev/badge" alt="OpenStatus Badge" />
                  </a>
                `,
              },
            ],
          },
        ],
      },
      prism: {
        theme: lightTheme,
        darkTheme: darkTheme,
        additionalLanguages: ['solidity', 'diff'],
      },
    }),
};

module.exports = config;
