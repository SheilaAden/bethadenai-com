'use client'

import { recordPortfolio } from '../portfolio/events'
import Link from 'next/link'
import { useState } from 'react'
import { selectedWork } from '@/lib/operations'

const filters = ['All work','Strategic operations','AI & automation','Systems development','Launch management']
const projects = [
  {
    title: 'Product relaunch coordination', type: 'Client project', tags: [1,4],
    intro: 'I coordinated the warehouse, web and fulfillment teams so each knew what had to happen before orders could open.',
    before: 'The storefront needs a quantity. The warehouse is still counting. Who gives checkout the green light?',
    after: 'The warehouse confirms stock, fulfillment checks packing and the web lead tests checkout before the launch decision.',
    steps: [['Inventory','Warehouse','Share the sellable count with the web team.'],['Packing','Fulfillment','Confirm packing instructions for each product.'],['Checkout','Web lead','Test an order and send the result to the launch lead.']],
    study: selectedWork.find(w => w.slug === 'product-relaunch')
  },
  {
    title: 'Paving bids & field operations', type: 'Client project', tags: [1],
    intro: 'I coordinated bid review and helped field teams decide who would finish open jobs when new orders changed hands.',
    before: 'A work order arrives during the transition. Two teams could pick it up, or both could assume the other has it.',
    after: 'Check whether the job was already open at cutover. That one fact sets the route.',
    steps: [['Open job','Original team','Keep the job with the crew that started it. Track it through completion.'],['New order','New operation','Send the order to the new scheduling team and confirm receipt.']],
    study: selectedWork.find(w => w.slug === 'paving-bid-and-transition')
  },
  {
    title: 'Proofmaster™', type: 'Ozark Mountains Distillery', tags: [3,2],
    intro: 'I built a distillery calculator and supported planning, marketing and investor materials with AI. Try a simplified U.S. proof conversion.',
    before: 'A worksheet lists alcohol by volume. The next person needs the figure in proof.',
    after: 'Enter the ABV once and see the corresponding U.S. proof alongside it.',
    steps: []
  },
  {
    title: 'Once & Always Books', type: 'My own business', tags: [3,4],
    intro: 'I built a workshop for turning family memories into personalized books and print-ready files. Flip through a sample.',
    before: 'A photo, a story and a dedication are sitting in three different places.',
    after: 'Bring the pieces into one book, review the pages and approve the finished file for printing.',
    steps: [['Cover','The Sunday Pancake Club','A little book for Rosie'],['Page 1','The secret ingredient','Grandma let me pour the batter. One pancake looked like a rabbit. We ate the ears first.'],['Page 2','For Rosie','May your kitchen always have room for one more chair.'],['Order','Print handoff','Review the dedication, approve the PDF and confirm the delivery details.']]
  },
  {
    title: 'Meeting follow-through', type: 'Workflow demo', tags: [2,1],
    intro: 'Take one line from a meeting and turn it into an assignment someone can actually finish.',
    before: '“We need pricing before Friday. Can someone chase that down?”',
    after: 'The meeting lead reviews the suggested owner and deadline with the team before sending the assignment.',
    steps: [['Notes','Pricing still missing','The team needs a supplier quote before Friday.'],['Assign','Purchasing lead · Thursday noon','Request updated pricing and attach the quote to the bid.'],['Follow up','Thursday at 1 PM','If the quote is missing, ask the bid lead whether to use a backup supplier.']]
  },
  {
    title: 'Vendor invoice review', type: 'Workflow demo', tags: [1,2],
    intro: 'Check a sample invoice against an approved quote and see which question to ask before approving payment.',
    before: 'The invoice total looks familiar, but nobody has checked the individual charges.',
    after: 'Match each charge to the quote and flag anything that needs an explanation.',
    steps: [['Quote','Approved · $800','Eight hours at $100 per hour.'],['Invoice','Billed · $950','Eight hours at $100 plus a $150 setup fee.'],['Review','$150 needs clarification','Ask the vendor for the approval covering setup or a corrected invoice.']]
  },
  {
    title: 'Executive morning brief', type: 'Workflow demo', tags: [2,1],
    intro: 'Sort a busy inbox into decisions, delegated work and updates that can wait.',
    before: 'An urgent sign-off is buried under routine shipping updates and meeting notes.',
    after: 'Give the owner a short decision list and route everything else to the person who can act.',
    steps: [['Decide','Before 10 AM','Approve the revised delivery date before the carrier releases the slot.'],['Delegate','Operations lead','Confirm the dock schedule and send receiving instructions.'],['Monitor','Afternoon update','Check for the pickup scan. Escalate only if the carrier misses the window.']]
  }
]

const actions=[
 ['project-coordination','Plan my product launch'],
 ['project-coordination','Coordinate my field transition'],
 ['workflow-systems','Discuss a custom calculator'],
 ['project-coordination','Plan my publishing workflow'],
 ['workflow-systems','Fix my meeting follow-up'],
 ['ai-automation','Streamline my invoice review'],
 ['ai-automation','Build my executive brief']
]
function Project({project:p}: {project: typeof projects[number]}) {
  const index=projects.indexOf(p)
  const [reason,cta]=actions[index]
  const [step, choose] = useState(0)
  const [abv, change] = useState(40)
  const [target, toggle] = useState(false)
  const book = p.title === 'Once & Always Books' && step < 3
  return (
    <article id={choices[index][1]} data-demo={choices[index][1]} className="scroll-mt-24 min-w-0 overflow-hidden rounded-2xl border border-silver bg-white shadow-sm">
      <div className="p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-widest text-[#006b65]">{p.type}</p>
        <h2 className="mt-2 text-2xl">{p.title}</h2>
        <p className="mt-3 text-graphite">{p.intro}</p>
      </div>
      <div role="group" aria-label={p.title + ' sample'} className="mx-4 rounded-xl bg-navy p-4 text-white sm:mx-6 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#86e6dc]">Interactive example</p>
        {p.steps.length ? <>
          <div className="flex flex-wrap gap-2">
            {p.steps.map(([label],i) => <button type="button" key={label} aria-pressed={step === i} onClick={()=>choose(i)}
              className="cursor-pointer rounded-md border border-white/40 px-3 py-2 text-sm font-semibold hover:border-white aria-pressed:bg-white aria-pressed:text-navy">{label}</button>)}
          </div>
          <div className="my-4 h-1 rounded-full bg-white/20" aria-hidden="true"><div className="h-full rounded-full bg-teal motion-safe:transition-all motion-safe:duration-500" style={{width: (step+1)*100/p.steps.length+'%'}}/></div>
          <div aria-live="polite">
            <div key={step} className={book ? 'rounded-r-lg border-l-4 border-gold bg-[#fff8e8] p-4 font-serif text-navy' : ''}>
              <strong className="text-lg">{p.steps[step][1]}</strong>
              <p className="mt-1 text-sm leading-relaxed">{p.steps[step][2]}</p>
            </div>
          </div>
        </> : <label className="block">Alcohol by volume
          <span className="my-4 flex flex-wrap items-center justify-between gap-2 text-2xl font-semibold"><span>{abv}% ABV</span><span className="text-[#86e6dc]">{abv*2} U.S. proof</span></span>
          <input type="range" aria-label="Alcohol by volume in percent" min="0" max="100" step="0.5" value={abv} onChange={e=>change(Number(e.target.value))} className="w-full cursor-pointer accent-teal"/>
          <span className="text-sm">U.S. proof = ABV percentage × 2</span>
        </label>}
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap gap-4">
          {['Before','Target workflow'].map((label,i)=><button type="button" key={label} aria-pressed={target===Boolean(i)} onClick={()=>toggle(Boolean(i))}
            className="cursor-pointer border-b-2 border-transparent py-2 text-sm font-semibold text-graphite aria-pressed:border-teal aria-pressed:text-[#006b65]">{label}</button>)}
        </div>
        <p className="mt-3 text-graphite" aria-live="polite"><span key={String(target)} className="block motion-safe:animate-[ba-rise_.32s_ease-out]">{target?p.after:p.before}</span></p>
        {p.study && <div className="mt-5 border-t border-silver pt-4">
          <details><summary className="cursor-pointer font-semibold">What changed on the project</summary><p className="mt-2">{p.study.outcome}</p></details>
          <Link href={'/work/'+p.study.slug} className="mt-4 inline-block font-semibold text-[#006b65] underline underline-offset-4">Read the case study →</Link>
        </div>}
        <Link className="mt-5 block rounded-md bg-[#006b65] px-4 py-3 text-center font-semibold text-white" href={'/contact?reason='+reason+'&demo='+choices[index][1]+'#contact-form'}>{cta} →</Link>
      </div>
    </article>
  )
}

export default function Gallery() {
  const [filter, set] = useState(0)
  const visible = projects.filter(p => !filter || p.tags.includes(filter))
  return <>
    <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
      {filters.map((name,i)=><button key={name} type="button" onClick={()=>set(i)} aria-pressed={filter===i}
        className="cursor-pointer rounded-full border border-navy/25 px-4 py-2.5 text-sm font-semibold hover:border-navy aria-pressed:bg-navy aria-pressed:text-white">{name}</button>)}
    </div>
    <p role="status" className="my-5 text-sm text-graphite">Showing {visible.length} of {projects.length} · Examples use sample data.</p>
    <div className="grid gap-6 lg:grid-cols-2">
      {visible.map(project=><Project key={project.title} project={project}/>)}
    </div>
  </>
}

const choices = [
  ['Launch a product','launch'],['Route field work','field'],['Build a calculator','calculator'],
  ['Create a book','books'],['Assign meeting tasks','meetings'],['Check an invoice','invoice'],['Brief the owner','brief']
]
export function PortfolioProjects(){
  const [active,setActive]=useState(0)
  const [tracked,track]=useState<number[]>([])
  function note(i:number){
    if(tracked.includes(i)) return
    track([...tracked,i])
    recordPortfolio('demo-'+choices[i][1])
  }
  return <section id="examples" className="grid items-start gap-8 py-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
    <div>
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#006b65]">Interactive portfolio</p>
      <h2 className="text-3xl md:text-4xl">Pick a problem. Try the fix.</h2>
      <p className="my-5 text-graphite">Choose an example, then try the controls inside it. The examples use sample data.</p>
      <div role="group" aria-label="Choose a demonstration" className="flex flex-wrap gap-2">
        {choices.map(([label],i)=><button type="button" key={label} aria-controls="active-example" aria-pressed={active===i}
          className="cursor-pointer rounded-lg border border-navy/30 px-3 py-2.5 text-sm font-semibold hover:border-teal aria-pressed:bg-navy aria-pressed:text-white"
          onClick={()=>{setActive(i);note(i)}}>{label}</button>)}
      </div>
    </div>
    <div id="active-example" className="min-w-0" onClickCapture={()=>note(active)} onChangeCapture={()=>note(active)}>
      <span role="status" className="sr-only">{projects[active].title}</span>
      <Project key={active} project={projects[active]} />
    </div>
  </section>
}
