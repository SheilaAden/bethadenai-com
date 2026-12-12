import type { MetadataRoute } from 'next'

/* ─────────────────────────────────────────────
   ROBOTS.TXT
   Next.js metadata route — generates /robots.txt at build time.

   Explicitly allows the major AI crawlers (in addition to the
   default wildcard rule) while excluding API routes.
   ───────────────────────────────────────────── */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI / answer-engine crawlers — named explicitly so there's no
      // ambiguity about intent, even though the wildcard rule above
      // already allows them.
      { userAgent: 'GPTBot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: ['/api/'] },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'PerplexityBot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Perplexity-User', allow: '/', disallow: ['/api/'] },
      { userAgent: 'ClaudeBot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Claude-User', allow: '/', disallow: ['/api/'] },
      { userAgent: 'anthropic-ai', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Google-Extended', allow: '/', disallow: ['/api/'] },
      { userAgent: 'GoogleOther', allow: '/', disallow: ['/api/'] },
      { userAgent: 'CCBot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Bytespider', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Applebot', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Applebot-Extended', allow: '/', disallow: ['/api/'] },
      { userAgent: 'cohere-ai', allow: '/', disallow: ['/api/'] },
      { userAgent: 'Meta-ExternalAgent', allow: '/', disallow: ['/api/'] },
    ],
    sitemap: 'https://www.bethadenai.com/sitemap.xml',
    host: 'https://www.bethadenai.com',
  }
}
