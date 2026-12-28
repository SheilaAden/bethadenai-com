import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArticleCard } from '@/components/global/ArticleCard'
import { Container } from '@/components/global/Container'
import { getAllArticles } from '@/lib/articles'

export const metadata: Metadata = {
  title: 'Business Templates & Practical ChatGPT Lessons',
  description: 'Practical ChatGPT lessons and articles from Beth Aden to help your team run meetings, improve handoffs, and get work moving.',
  alternates: { canonical: '/resources' },
}

export default function ResourcesPage() {
  const lessons = getAllArticles('operations-articles').filter(
    (article) => article.category === 'ChatGPT for Business'
  )

  return (
    <>
      <section className="bg-graphite py-14 md:py-20">
        <Container>
          <h1 className="font-heading text-4xl font-semibold text-white md:text-5xl">
            Business Resources
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">
            Practical tools for getting work organized and keeping your team moving.
          </p>
        </Container>
      </section>
      <section className="bg-white py-12 md:py-16" aria-labelledby="chatgpt-for-business">
        <Container>
          <div className="mb-10 rounded-xl bg-silver p-6"><h2 className="text-2xl">What’s slowing your business down?</h2><p className="my-3">Answer seven questions and get a concrete first step for your team.</p><Link className="font-semibold text-[#006b65] underline" href="/quiz">Take the free bottleneck quiz →</Link></div>
          <h2 id="chatgpt-for-business" className="font-heading text-3xl font-semibold text-navy">
            ChatGPT for Business
          </h2>
          <p className="mt-3 max-w-2xl text-graphite">
            Start with a business problem. Try a tool or workflow, then decide what to change and how you’ll measure the result.
          </p>
          <aside className="mt-6 max-w-2xl rounded-xl border border-silver bg-cloud p-5" aria-labelledby="profit-tool">
            <h3 id="profit-tool" className="font-heading text-xl font-semibold text-navy">How many sales will it take?</h3>
            <p className="mt-2 text-graphite">Change your price, fees, and costs to see your break-even point and the sales you’d need to reach your goal.</p>
            <Link href="https://ai-discovery-lab.bethaden.chatgpt.site/#profit-calculator" className="mt-3 inline-block font-semibold text-[#006b65] underline underline-offset-4">Try the free Digital Product Profit Calculator</Link>
          </aside>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <ArticleCard key={lesson.slug} {...lesson} href={`/articles/${lesson.slug}`} />
            ))}
          </div>
          <Link href="/articles" className="mt-8 inline-block font-semibold text-navy underline underline-offset-4">
            Browse all business articles
          </Link>
        </Container>
      </section>
      <section className="border-t border-silver bg-cloud py-12 md:py-16" aria-labelledby="business-templates">
        <Container>
          <h2 id="business-templates" className="font-heading text-3xl font-semibold text-navy">
            Business Templates &amp; Guides
          </h2>
          <div className="mt-6 flex max-w-2xl flex-col gap-5 sm:flex-row sm:items-center">
            <Image
              src="/images/meeting-follow-through-kit.png"
              alt="Meeting Follow-Through Kit cover"
              width={160}
              height={160}
              className="rounded-lg"
            />
            <div>
              <h3 className="font-heading text-xl font-semibold text-navy">Meeting Follow-Through Kit</h3>
              <p className="mt-2 text-graphite">
                Get an editable Excel tracker, three Word email templates, and a PDF guide for turning meeting decisions into tasks your team can track.
              </p>
              <Link
                href="https://stan.store/BethAden/p/meeting-followthrough-kit"
                className="mt-4 inline-block font-semibold text-navy underline underline-offset-4"
              >
                Get the kit on Stan
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
