/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://big-null.github.io',
  output: 'export',
  sourceDir: '.next',
  outDir: 'out',
  exclude: [
    '/search-index.json',
    '/404',
    '/500',
    '/_not-found',
    '/_global-error',
  ],
  generateRobotsTxt: true,
}
