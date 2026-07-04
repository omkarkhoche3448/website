import { GetServerSideProps } from 'next'

function generateSiteMap() {
  const baseUrl = 'https://agenticants.ai'

  const staticPages = ['']

  const docPages = [
    '/docs',
    '/docs/getting-started/quick-start',
    '/docs/getting-started/installation',
    '/docs/getting-started/authentication',
    '/docs/core-concepts',
    '/docs/core-concepts/ai-agents',
    '/docs/core-concepts/three-pillars',
    '/docs/core-concepts/credits',
    '/docs/core-concepts/observability',
    '/docs/core-concepts/tracing',
    '/docs/llmops',
    '/docs/llmops/model-lifecycle',
    '/docs/llmops/prompt-ops',
    '/docs/llmops/model-governance',
    '/docs/llmops/performance-optimization',
    '/docs/integrations',
    '/docs/integrations/python-sdk',
    '/docs/integrations/java-sdk',
    '/docs/integrations/langchain',
    '/docs/integrations/jira',
    '/docs/integrations/slack',
    '/docs/aigovernance/aicost',
    '/docs/aigovernance/aicost/cost-tracking',
    '/docs/aigovernance/aicost/token-monitoring',
    '/docs/aigovernance/aicost/roi-analytics',
    '/docs/aigovernance/airesilient',
    '/docs/aigovernance/airesilient/alerting',
    '/docs/aigovernance/airesilient/incident-response',
    '/docs/aigovernance',
    '/docs/aigovernance/pii-detection',
    '/docs/aigovernance/guardrails',
    '/docs/aigovernance/compliance',
    '/docs/aigovernance/rbac',
    '/docs/aigovernance/data-privacy',
    '/docs/api-reference',
    '/docs/guides',
  ]

  const homepageSections = [
    '/#pillars',
    '/#features',
    '/#pricing',
    '/#contact',
  ]

  const allPages = [...staticPages, ...docPages, ...homepageSections]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map((path) => {
      const url = `${baseUrl}${path}`
      const priority = path === '' ? '1.0' : path.includes('/docs/') ? '0.8' : '0.9'
      const changefreq = path === '' ? 'daily' : 'weekly'

      return `
    <url>
      <loc>${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
    </url>`
    })
    .join('')}
</urlset>`
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemap = generateSiteMap()

  res.setHeader('Content-Type', 'text/xml')
  res.write(sitemap)
  res.end()

  return { props: {} }
}

export default function SiteMap() {
  return null
}
