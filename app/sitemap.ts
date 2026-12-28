import type { MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/articles'
import { operationsServices, selectedWork } from '@/lib/operations'

/* ─────────────────────────────────────────────
   SITEMAP.XML
   Next.js metadata route — generates /sitemap.xml at build time.

   Lists current public pages, case studies, and resources. Redirected routes
   and purchase fulfillment pages are intentionally excluded.
   ───────────────────────────────────────────── */

const BASE_URL = 'https://www.bethadenai.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL+'/quiz' },
    { url: BASE_URL+'/services/training' },
    { url: BASE_URL+'/services/custom-gpt' },
    { url: BASE_URL+'/assessment' },
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/portfolio` },
    { url: `${BASE_URL}/services` },
    { url: `${BASE_URL}/work` },
    { url: `${BASE_URL}/articles` },
    { url: `${BASE_URL}/resources` },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/speaking` },
    { url: `${BASE_URL}/contact` },
  ]

  const caseStudyRoutes: MetadataRoute.Sitemap = selectedWork.map(({ slug }) => ({
    url: `${BASE_URL}/work/${slug}`,
  }))

  const articleRoutes = getAllArticles('operations-articles').map(({ slug }) => ({
    url: `${BASE_URL}/articles/${slug}`,
  }))

  const services = operationsServices.map(({id}) => ({ url: BASE_URL + '/services/' + id }))
  return [...staticRoutes, ...services, ...caseStudyRoutes, ...articleRoutes]
}
