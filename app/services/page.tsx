import { engagements } from '@/lib/engagements'
import { Recommendation } from '@/components/global/BethTestimonials'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/global/Container'
import { CTABlock } from '@/components/global/CTABlock'
import { OwnerKnowledgeOffer } from '@/components/global/OwnerKnowledgeOffer'
import { Section } from '@/components/global/Section'
import { operationsServices, selectedWork } from '@/lib/operations'

export const metadata: Metadata = {
  title: 'Operations Consulting, Workflow Design & AI Systems',
  description: 'Hands-on operations consulting for stalled projects, launches, bids, and business transitions. Beth Aden helps teams clarify ownership and build workflows they can run.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <Section background="silver">
        <Container>
          <h1 className="max-w-3xl text-4xl md:text-5xl">Strategic operations and systems support</h1>
          <p className="mt-5 max-w-2xl text-lg text-graphite">
            Bring me in for a specific project, a workflow that needs fixing, or ongoing help keeping priorities and people aligned.
          </p>
          <div className="mt-5 flex flex-wrap gap-6 font-semibold text-[#006b65] underline"><Link href="#pricing">See starting prices</Link><Link href="/quiz">Take the free quiz</Link></div>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 className="text-3xl md:text-4xl">Four ways to work with me</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className="rounded-lg border border-silver bg-white p-6">
              <h3 className="text-xl">Find the problem</h3>
              <p className="my-4 text-graphite">We trace one job from request to delivery. You leave with a short list of delays, automation opportunities, and the first fix I recommend.</p>
              <Link href="/assessment" className="font-semibold text-[#006b65] underline">Explore the $297 Business Bottleneck Assessment</Link>
            </article>
            <article className="flex flex-col items-start rounded-lg border border-silver bg-white p-6">
              <h3 className="text-xl">Fix one process</h3>
              <p className="mb-5 mt-3 flex-1 text-graphite">
                We pick a recurring problem. I capture how the work gets done, build the checklist and decision rules,
                and walk the team through it. We agree up front on what the handoff includes.
              </p>
              <Link href="/contact?reason=owner-knowledge#contact-form"
                className="font-semibold text-[#006b65] underline underline-offset-4">
                I have a process to fix
              </Link>
            </article>
            <article className="flex flex-col items-start rounded-lg border border-silver bg-white p-6">
              <h3 className="text-xl">Get ongoing operations support</h3>
              <p className="mb-5 mt-3 flex-1 text-graphite">
                I stay involved to keep priorities, decisions, and handoffs moving across the team.
                We agree up front on what I own and how often we check in.
              </p>
              <Link href="/contact?reason=operations-support#contact-form"
                className="font-semibold text-[#006b65] underline underline-offset-4">
                I need ongoing operations support
              </Link>
            </article>
            <article className="rounded-lg border border-silver bg-white p-6">
              <h3 className="text-xl">Train your team</h3>
              <p className="my-4 text-graphite">Bring a recurring task to a hands-on AI workshop. Your team practices with a real example and learns how to check the output.</p>
              <Link href="/contact?reason=training#contact-form" className="font-semibold text-[#006b65] underline">Discuss team training</Link>
            </article>
          </div>
        </Container>
      </Section>
      <Section background="silver">
        <Container>
          <h2 id="pricing" className="scroll-mt-24 text-3xl">What it costs to work with me</h2>
          <p className="mt-3">Prices are in USD. We’ll agree on scope, fees and any software costs before work starts.</p>
          <div className="mt-6 divide-y divide-silver rounded-xl bg-white px-6">
            <Link className="flex flex-wrap justify-between gap-3 py-5 font-semibold" href="/assessment"><span className="text-[#006b65] underline">Business Bottleneck Assessment</span><span>$297</span></Link>
            {Object.entries(engagements).map(([id,item])=><Link key={id} href={'/services/'+id} className="flex flex-wrap justify-between gap-3 py-5 font-semibold"><span className="text-[#006b65] underline">{item.name}</span><span>{item.price}</span></Link>)}
          </div>
          <p className="mt-4">Workflow design and AI automation can overlap. A single project gets one proposal covering the work you need.</p>
        </Container>
      </Section>
      <OwnerKnowledgeOffer />

      <Section>
        <Container>
          <h2 id="stalled-projects" className="scroll-mt-24 text-3xl md:text-4xl">
            Hands-on operations consulting for stalled projects
          </h2>
          <p className="mt-4 max-w-2xl text-graphite">
            I help business owners get stalled launches, bids, and transitions moving again.
            When deadlines slip and decisions keep landing back on your desk, I work with your
            team to find where work is getting stuck, clarify who owns the next step, and
            put a workflow in place that your team can keep running.
          </p>
          <ul aria-label="Stalled project case studies" className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {selectedWork
              .filter(({ slug }) => slug === 'product-relaunch' || slug === 'paving-bid-and-transition')
              .map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/work/${slug}`} className="font-semibold text-[#006b65] underline underline-offset-4">
                    {title}
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          {operationsServices.map(({ id, title, description, deliverables }) => (
            <article key={id} id={id} className="grid scroll-mt-24 gap-5 border-b border-silver pb-10 last:border-b-0 last:pb-0 md:grid-cols-2">
              <div>
                <h2 className="text-2xl md:text-3xl">{title}</h2>
                <p className="mt-4 max-w-xl text-graphite">{description}</p>
                <Link className="mt-4 inline-block font-semibold text-[#006b65] underline" href={`/services/${id}`}>Explore {id === 'ai-automation' ? 'AI integration & automation' : title.toLowerCase()} →</Link>
              </div>
              <ul className="list-disc space-y-2 pl-6 text-graphite">
                {deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </article>
          ))}
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 id="build" className="scroll-mt-24 text-3xl">What I can build for you</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[
              ['Answer repeat questions', 'A custom GPT that draws on your procedures and flags questions for a manager.', 'ai-automation'],
              ['Keep leads from slipping away', 'A CRM workflow that assigns inquiries, drafts follow-up emails, and flags overdue replies.', 'ai-automation'],
              ['Skip the Friday spreadsheet chase', 'An executive dashboard and automated report showing deadlines, owners, and decisions you need to make.', 'workflow-systems'],
              ['Get new hires up to speed', 'An onboarding checklist with step-by-step procedures and a sign-off for each trainer.', 'workflow-systems'],
              ['Keep a launch on schedule', 'A project tracker that shows which tasks are waiting on another team and who moves next.', 'project-coordination'],
            ].map(([goal, tool, reason]) => (
              <article key={goal} className="border-t border-silver pt-4">
                <h3 className="text-xl">{goal}</h3>
                <p className="my-3 text-graphite">{tool}</p>
                <Link className="font-semibold text-[#006b65] underline" href={`/contact?reason=${reason}#contact-form`}>Discuss this project →</Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <Container className="grid gap-5 pb-12 md:grid-cols-2">
        <Recommendation by="mike" />
        <Recommendation by="patty" />
      </Container>
      <CTABlock headline="Let’s talk through the work"
        body="Tell me what you’re trying to move forward and what’s getting in the way."
        primaryCTA={{ text: 'Talk Through What’s Stuck', href: '/contact' }} />
    </>
  )
}
