import Link from 'next/link'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import type { Article } from '@/types'
import { Container } from '@/components/global/Container'
import { Breadcrumb } from '@/components/global/Breadcrumb'
import { formatDate } from '@/lib/utils'


export function articleMetadata(article: Article, url: string): Metadata {
  // Content files sometimes bake a literal "— Beth Aden AI" suffix into
  // metaTitle. The root layout's title template already appends that
  // suffix to every page title, so any trailing copy here is stripped
  // to avoid a duplicated "— Beth Aden AI — Beth Aden AI" title.
  const rawTitle = article.metaTitle ?? article.title
  const title = rawTitle.replace(/\s*—\s*Beth Aden AI\s*$/, '')

  return {
    title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: article.description,
      url,
      type: 'article',
      ...(article.date && { publishedTime: article.date }),
      authors: ['Beth Aden'],
      images: ['/images/beth-aden-portrait.webp'],
    },
  }
}

export function ArticleDetail({ article, url, parent }: {
  article: Article
  url: string
  parent: { label: string; href: string }
}) {
  const editorialCover = parent.href === '/articles'
    ? {
        'turn-an-onboarding-checklist-into-a-quiz': { tagline: 'From checklist to practice.', icon: '✓' },
        'control-your-chatgpt-research-sources': { tagline: 'Check the source before you buy.', icon: '↗' },
        'review-a-vendor-invoice-before-you-pay': { tagline: 'Match the charge to the paperwork.', icon: '✓' },
        'never-let-a-quote-go-cold': { tagline: 'Give the quote a next step.', icon: '✓' },
        'better-chatgpt-prompts-start-with-better-context': { tagline: 'Say it naturally. Give it context.', icon: 'R' },
      }[article.slug as 'turn-an-onboarding-checklist-into-a-quiz' | 'control-your-chatgpt-research-sources' | 'better-chatgpt-prompts-start-with-better-context' | 'review-a-vendor-invoice-before-you-pay' | 'never-let-a-quote-go-cold']
    : undefined

  /* ── Structured Data ── */
  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.bethadenai.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: parent.label,
            item: `https://www.bethadenai.com${parent.href}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: url,
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.description,
        url: url,
        ...(article.date && { datePublished: article.date }),
        author: { '@id': 'https://www.bethadenai.com/about#person' },
        publisher: { '@id': 'https://www.bethadenai.com/#organization' },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
      },
      ...(article.faqs?.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
      {
        '@type': 'Person',
        '@id': 'https://www.bethadenai.com/about#person',
        name: 'Beth Aden',
        jobTitle: 'Strategic Operations & AI Systems Partner',
        worksFor: { '@id': 'https://www.bethadenai.com/#organization' },
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.bethadenai.com/#organization',
        name: 'Beth Aden',
        url: 'https://www.bethadenai.com',
      },
    ],
  }

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* ── Article Header ── */}
      <section className={editorialCover ? 'bg-navy py-12 md:py-16' : 'bg-graphite py-14 md:py-20'}>
        <Container>
          <div className="mb-8">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                parent,
                { label: article.title },
              ]}
              light
            />
          </div>
          {editorialCover && (
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-gold/50 pb-7">
              <div>
                <p className="mb-3 text-xs font-heading font-semibold uppercase tracking-[0.2em] text-teal">Beth Aden</p>
                <p className="font-heading text-2xl font-semibold leading-tight text-white md:text-4xl">{editorialCover.tagline}</p>
              </div>
              <span aria-hidden="true" className="hidden h-16 w-20 items-center justify-center rounded-xl border border-gold text-4xl text-teal sm:inline-flex">{editorialCover.icon}</span>
            </div>
          )}
          <div className="max-w-3xl">
            {/* Category + badge row */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="px-2.5 py-0.5 border border-teal/30 text-teal text-xs font-heading font-semibold rounded-full">
                {article.category}
              </span>
              {article.badge && (
                <span className="px-2.5 py-0.5 bg-gold/15 text-silver text-xs font-heading font-semibold rounded-full">
                  {article.badge}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="font-heading font-semibold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
              {article.title}
            </h1>

            {/* Meta: author · reading time · date */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-silver/70">
              <span>Written by {article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime} min read</span>
              {article.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Article Body ── */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          {/*
            Prose customization targets:
            - prose-headings: Montserrat SemiBold, navy
            - prose-p: graphite, relaxed leading
            - prose-a: teal, no underline by default
            - prose-strong: navy SemiBold (bold question items in FAQ section)
            - prose-hr: silver (section dividers in article body)
          */}
          <div className="max-w-3xl mx-auto">
            <div className={`
              prose prose-lg max-w-none
              prose-headings:font-heading prose-headings:font-semibold prose-headings:text-navy
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:leading-snug
              prose-p:text-graphite prose-p:leading-relaxed prose-p:my-4
              prose-a:text-teal prose-a:no-underline prose-a:font-medium
              hover:prose-a:underline
              prose-strong:text-navy prose-strong:font-semibold
              prose-hr:border-silver prose-hr:my-8
              prose-li:text-graphite
              ${editorialCover ? 'prose-pre:whitespace-pre-wrap prose-pre:break-words prose-pre:border-l-4 prose-pre:border-[#087a76] prose-pre:bg-[#f1f6f6] prose-pre:text-[#183d41] prose-pre:font-sans prose-pre:text-base prose-pre:leading-relaxed [&_pre_code]:font-sans [&_pre_code]:text-[#183d41] [&_.practice-checklist]:rounded-xl [&_.practice-checklist]:bg-[#f6f3ec] [&_.practice-checklist]:p-5 [&_.practice-checklist_ol]:my-0' : ''}
            `}>
              <MDXRemote source={article.content} />
            </div>
          </div>
        </Container>
      </section>
      <Container className="pb-12">
        <aside className="mx-auto max-w-3xl rounded-xl bg-silver p-6">
          <h2 className="text-xl">Put this to work with your team</h2>
          <p className="my-3">I’m <Link href="/about" className="underline">Beth Aden</Link>. I help teams turn recurring decisions into clear steps, owners and deadlines.</p>
          <div className="flex flex-wrap gap-5 font-semibold text-[#006b65]">
            <Link href="/services/workflow-systems">Build a workflow →</Link>
            <Link href="/services/project-coordination">Coordinate a launch →</Link>
            <Link href="/services/operations-support">Get operations support →</Link>
          </div>
        </aside>
      </Container>
    </>
  )
}
