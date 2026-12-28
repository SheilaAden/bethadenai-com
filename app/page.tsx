import { BethTestimonials } from '@/components/global/BethTestimonials'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/global/Container'
import { CTABlock } from '@/components/global/CTABlock'
import { ClarityBoard, LaunchWorkflow } from '@/components/global/LaunchWorkflow'
import { OwnerKnowledgeOffer } from '@/components/global/OwnerKnowledgeOffer'
import { Section } from '@/components/global/Section'
import { operationsDescription, operationsServices, selectedWork } from '@/lib/operations'

export const metadata: Metadata = {
  title: { absolute: 'Beth Aden | Strategic Operations & AI Systems Partner' },
  alternates: { canonical: '/' },
  description: operationsDescription,
}

export default function Home() {
  return (
    <>
      <section className="ba-hero border-b border-silver bg-cloud py-10 md:py-14">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-wide text-[#006b65]">
              Beth Aden · Strategic Operations &amp; AI Systems Partner
            </p>
            <h1 className="max-w-3xl text-4xl tracking-tight sm:text-5xl lg:text-6xl">
              Everything runs through you.<br />
              <span className="ba-mark">Let’s fix that.
                <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M3 11 Q122 -3 297 7 Q172 4 64 12" stroke="#00b8ae" strokeWidth="3" strokeLinecap="round" fill="none"/>
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-graphite">
              I help business owners get stalled projects moving, fix broken handoffs, and use AI to cut repetitive work.
              I build the system with your team, test it, and make sure everyone knows what they own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-md bg-[#006b65] px-5 py-3 font-semibold text-white hover:bg-[#005650]">
                Talk Through What’s Stuck
              </Link>
              <Link href="/work" className="rounded-md border border-navy/30 px-5 py-3 font-semibold hover:bg-silver">
                See My Work
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden rounded-xl bg-silver">
            <Image src="/images/beth-aden-portrait.webp" alt="Beth Aden" fill priority
              sizes="(min-width: 1024px) 44vw, (min-width: 600px) 448px, 100vw"
              className="object-cover object-center" />
          </div>
        </Container>
      </section>

      <Container className="py-6">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-navy p-6 text-white md:p-8">
          <div><h2 className="text-2xl text-white">Where does work slow down?</h2><p className="mt-2 text-silver">Seven questions. One fix to try this week. No email required.</p></div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/quiz" className="rounded-md bg-white px-5 py-3 font-semibold text-navy">Take the free quiz →</Link>
            <Link href="/assessment" className="underline underline-offset-4">Explore the $297 assessment</Link>
            <Link href="/services#pricing" className="underline underline-offset-4">See pricing</Link>
          </div>
        </div>
      </Container>
      <ClarityBoard />
      <OwnerKnowledgeOffer showHandoff />

      <LaunchWorkflow />

      <Section>
        <Container>
          <h2 className="text-3xl md:text-4xl">Where I can step in</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {operationsServices.map(({ id, title, description }) => (
              <article key={id} className="ba-card flex flex-col rounded-lg border border-silver bg-white p-6">
                <h3 className="text-xl">{title}</h3>
                <p className="mb-5 mt-3 flex-1 text-graphite">{description}</p>
                <Link href={`/services/${id}`} className="font-semibold text-[#006b65] underline-offset-4 hover:underline">
                  Explore {id === 'ai-automation' ? 'AI integration & automation' : title.toLowerCase()}
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 border-t border-silver pt-6">
            <h3 className="text-xl">What’s stuck?</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                { reason: 'ai-automation', label: 'I keep doing the same task by hand' },
                { reason: 'project-coordination', label: 'My project is stalled' },
                { reason: 'workflow-systems', label: 'Our handoffs keep breaking' },
                { reason: 'operations-support', label: 'I need ongoing operations support' },
              ].map(({ reason, label }) => (
                <Link key={reason} href={`/contact?reason=${reason}#contact-form`}
                  className="rounded-md border border-navy/25 px-4 py-2.5 font-semibold text-[#006b65] hover:bg-silver">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section background="silver">
        <Container>
          <h2 className="text-3xl md:text-4xl">Selected work</h2>
          <div className="my-8 grid gap-8 md:grid-cols-2">
            {selectedWork.map(({ slug, title, description }) => (
              <article key={title} className="ba-card rounded-xl bg-white p-6">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#006b65]">
                  {(slug === 'product-relaunch' ? ['Stock', 'Checkout', 'Shipping'] : ['Bid review', 'Open orders', 'Routing']).map((step, i) =>
                    <span key={step}>{i > 0 && '→ '}{step}</span>)}
                </div>
                <h3 className="text-xl"><Link href={`/work/${slug}`} className="underline-offset-4 hover:underline">{title}</Link></h3>
                <p className="mt-3 text-graphite">{description}</p>
              </article>
            ))}
          </div>
          <Link href="/work" className="font-semibold text-[#006b65] underline underline-offset-4">
            See more of my work
          </Link>
        </Container>
      </Section>

      <BethTestimonials />
      <Section>
        <Container>
          <h2 className="text-3xl md:text-4xl">Put it to work</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Link href="https://ai-discovery-lab.bethaden.chatgpt.site" className="ba-card rounded-xl bg-navy p-7 text-white">
              <h3 className="text-2xl">AI Discovery Lab</h3>
              <p className="my-4">Start with a business problem and try a tool or workflow your team can repeat.</p>
              <strong className="text-[#75e5da]">Open the free Discovery Lab</strong>
            </Link>
            <Link href="/resources" className="ba-card flex items-center gap-4 rounded-xl border border-silver p-6">
              <Image src="/images/meeting-follow-through-kit.png" alt="" width={112} height={112} className="h-auto w-1/4 rounded-lg" />
              <div>
                <h3 className="text-2xl">Business Toolkit</h3>
                <p className="my-4">Turn meeting notes into decisions, owners and deadlines with the Meeting Follow-Through Kit.</p>
                <strong className="text-[#006b65]">Explore resources →</strong>
              </div>
            </Link>
          </div>
        </Container>
      </Section>

      <CTABlock headline="What’s stuck in your business?"
        body="Tell me what needs to happen and where the work keeps getting held up."
        primaryCTA={{ text: 'Talk Through What’s Stuck', href: '/contact' }} />
    </>
  )
}
