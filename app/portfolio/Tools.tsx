'use client'

import { useState } from 'react'
import { Container } from '@/components/global/Container'
import { ContactForm } from '@/components/global/ContactForm'
import Link from 'next/link'
import { recordPortfolio } from './events'

const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const fields = [
  ['People affected',1,100000,1],
  ['Hours lost per person each week',0,168,0.01],
  ['Hourly cost per person ($)',0,100000,0.01],
] as const

export function CostEstimate() {
  const [values,setValues]=useState(['5','3','35'])
  const [edited,edit]=useState(false)
  const [result,setResult]=useState<number[] | null>(null)
  const [people,hours,rate]=result ?? [5,3,35]
  const annual=people*hours*52
  return <section id="cost" className="bg-silver py-14">
    <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <form onSubmit={e=>{e.preventDefault();setResult(values.map(Number));recordPortfolio('estimate')}}>
        <h2 className="text-3xl md:text-4xl">What is operational chaos costing you?</h2>
        <p className="my-5">Think about time spent chasing approvals, redoing work or searching for updates. Replace the sample numbers with your own.</p>
        {fields.map(([name,min,max,step],i)=><label key={name} className="mb-4 flex flex-wrap items-center justify-between gap-2 font-semibold">
          {name}
          <input required type="number" min={min} max={max} step={step} inputMode={i?'decimal':'numeric'} value={values[i]}
            className="w-32 rounded-md border border-navy/40 bg-white px-3 py-2"
            onChange={e=>{edit(true);setValues(values.map((v,j)=>j===i?e.target.value:v));setResult(null)}}/>
        </label>)}
        <button className="cursor-pointer rounded-lg bg-[#006b65] px-5 py-3 font-semibold text-white hover:bg-navy">Calculate annual cost</button>
        <p className="mt-3 text-sm text-graphite">Your figures stay in this browser tab.</p>
      </form>
      <div className="min-w-0 rounded-2xl bg-navy p-6 text-white md:p-9">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#86e6dc]">{result?'Your estimate':edited?'Update':'Example'} · Annual labor cost</p>
          {edited && !result ? <p className="my-4 text-xl">Choose “Calculate annual cost” to see your updated estimate.</p> : <><p className="my-4 break-words text-4xl font-semibold tracking-tight md:text-5xl">{money.format(annual*rate)}</p>
          <p>{people} × {hours} hours × ${rate} × 52 weeks</p>
          <p className="mt-4 border-t border-white/25 pt-4">{annual.toLocaleString('en-US')} staff hours a year. Recovering just one quarter would free up {(annual/4).toLocaleString('en-US')} hours.</p></>}
        </div>
        <p className="my-5 text-sm text-silver">This estimates the value of time, rounded to the nearest dollar. Actual cash savings depend on how you use the hours recovered.</p>
        <a href="#assessment" className="font-semibold text-[#86e6dc] underline underline-offset-4">Help me find the first fix →</a>
      </div>
    </Container>
  </section>
}

export function Inquiry(){
  const [assessment,setAssessment]=useState(false)
  return <section id="assessment" className="grid items-start gap-8 py-14 lg:grid-cols-2 lg:gap-16">
    <div>
      <h2 className="text-3xl md:text-4xl">What could you do with those hours back?</h2>
      <p className="my-5 text-lg">Tell me where the work stalls and who has to step in. I’ll read your message personally and follow up about the next step.</p>
      <p>Prefer email? <a href="mailto:beth@bethadenai.com" className="font-semibold text-[#006b65] underline">beth@bethadenai.com</a></p>
    </div>
    <div>
      <label className="mb-4 flex cursor-pointer items-start gap-3 rounded-lg bg-silver p-4 font-semibold">
        <input className="mt-1 size-5 shrink-0 accent-[#006b65]" type="checkbox" checked={assessment} onChange={e=>setAssessment(e.target.checked)}/>
        I’d like to discuss the $297 Business Bottleneck Assessment.
      </label>
      <Link href="/assessment" className="mb-4 inline-block font-semibold text-[#006b65] underline">See what the assessment includes</Link>
      <ContactForm initialReason="operations-support" portfolio={assessment?'assessment':'inquiry'} />
    </div>
  </section>
}
