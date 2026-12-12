import { BethTestimonials } from '@/components/global/BethTestimonials'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/global/Container'
import Gallery from './Gallery'
import { Section } from '@/components/global/Section'


export const metadata: Metadata = {
  title: 'Selected Operations & Systems Work',
  description: 'Examples of Beth Aden’s work in product relaunch coordination, paving operations, and building practical business tools.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <>
      <div className="bg-cloud py-12 md:py-16">
        <Container>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#006b65]">Selected work</p>
          <h1 className="text-4xl tracking-tight md:text-5xl lg:text-6xl">Real businesses. Real problems.<br/>
            <span className="text-[#006b65]">Here’s how I get things moving.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-graphite">Pick a project and try a decision the team faces. You’ll see who takes it from there, what they need and where the work goes next.</p>
          <Gallery />
        </Container>
      </div>
      <BethTestimonials />
      <Section background="navy">
        <Container>
          <div className="max-w-3xl text-white">
            <h2 className="text-3xl md:text-4xl">You don’t need another person telling you what’s wrong.</h2>
            <p className="mt-5 text-xl text-silver">You need someone who can step in, sort it out, and help your team get it done.</p>
            <p className="ba-mark mt-5 pb-1 text-xl italic" style={{color:'#75e5da'}}>Beth Aden
              <svg viewBox="0 0 110 10" aria-hidden="true"><path pathLength="1" d="M1 8 Q48 0 109 5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
            </p>
            <div><Link className="mt-8 inline-block rounded-md bg-white px-5 py-3 font-semibold text-navy hover:bg-silver" href="/contact">Let’s talk about your business →</Link></div>
          </div>
        </Container>
      </Section>
    </>
  )
}
