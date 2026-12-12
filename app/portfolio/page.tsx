import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/global/Container'
import { ClarityBoard } from '@/components/global/LaunchWorkflow'
import { BethTestimonials } from '@/components/global/BethTestimonials'
import { PortfolioProjects } from '../work/Gallery'
import { CostEstimate, Inquiry } from './Tools'

const title = 'Beth Aden | Operations Consulting & Workflow Portfolio'
const description = 'Try a launch handoff, review a sample invoice and estimate the cost of lost time. See how Beth Aden helps teams work without waiting on the owner.'
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/portfolio' },
  openGraph: { title, description, url: '/portfolio', images: ['/images/beth-aden-portrait.webp'] },
  twitter: { card: 'summary', title, description, images: ['/images/beth-aden-portrait.webp'] }
}

export default function PortfolioPage() {
  return <div id="beth-portfolio">
    <Container>
      <div className="flex items-center justify-between gap-2 border-b border-silver py-5">
        <Link href="/" className="font-heading text-xl font-semibold">Beth Aden</Link>
        <a href="#assessment" className="text-sm font-semibold text-[#006b65] underline-offset-4 hover:underline">Talk with Beth ↗</a>
      </div>
      <section className="ba-hero grid items-center gap-8 py-10 md:grid-cols-[1.45fr_1fr] md:py-16 lg:gap-16">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[.15em] text-[#006b65]">Strategic operations &amp; AI systems</p>
          <h1 className="text-4xl tracking-tight sm:text-5xl lg:text-6xl">Your business is growing.<br/><span className="text-[#006b65]">Your systems haven’t caught up.</span></h1>
          <p className="my-6 max-w-xl text-lg text-graphite">I’m Beth Aden. I help business owners get out of the middle of every decision. Together we fix the handoffs, assign the work and give your team a plan they can run.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#examples" className="rounded-lg bg-[#006b65] px-5 py-3 font-semibold text-white hover:bg-navy">See how I can help ↓</a>
            <a href="#cost" className="font-semibold text-[#006b65] underline underline-offset-4">Estimate the cost</a>
          </div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl md:aspect-[4/5]">
          <Image src="/images/beth-aden-portrait.webp" alt="Beth Aden" fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[center_25%]" />
        </div>
      </section>
      <section className="border-t border-silver py-10">
        <h2 className="text-2xl">Sound familiar?</h2>
        <ul className="mt-5 grid gap-6 md:grid-cols-3">
          {['You took Friday off. Your phone didn’t.', 'Everyone thought someone else was following up on the quote.', 'You bought the software. Your team still runs the business from an inbox.'].map((line,i)=>
            <li className="border-l-2 border-teal pl-4 text-lg" key={i}>{line}</li>)}
        </ul>
      </section>
    </Container>
    <ClarityBoard />
    <Container><PortfolioProjects /></Container>
    <CostEstimate />
    <BethTestimonials />
    <Container><Inquiry />
      <div className="flex flex-wrap justify-between gap-4 border-t border-silver py-6 text-sm">
        <span>© Beth Aden</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
      </div>
    </Container>
  </div>
}
