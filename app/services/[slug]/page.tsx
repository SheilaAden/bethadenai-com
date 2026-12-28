import { Recommendation } from '@/components/global/BethTestimonials'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/global/Container'
import { operationsServices } from '@/lib/operations'

import { engagements } from '@/lib/engagements'
const additional=[
 {id:'custom-gpt',title:'Custom GPT Development for Small Businesses',
 description:'Beth Aden builds custom GPTs for teams that answer recurring questions, prepare drafts or train new staff.',
 deliverables:['A custom GPT for one defined task','Test questions and review rules','A handoff guide for your team'],
 question:'How many times have you explained the same policy this month?',
 intro:'We’ll turn your approved procedures into a reference assistant. I test it with people who know the work, including cases where the right answer is to ask a manager.',
 scenario:'A new hire needs to answer a return request. The order falls outside the standard window.',
 steps:['The assistant locates the relevant policy and identifies the missing purchase date.','The employee confirms the date and checks the policy.','The assistant prepares a manager review request without promising a refund.'],
 link:'/work#brief',label:'Try the executive brief demo',ask:'What should your assistant help with?'},
 {id:'training',title:'AI Training for Small Business Teams',
 description:'Practice using AI for real work with a hands-on team workshop led by Beth Aden. Learn to check drafts, protect sensitive information and handle exceptions.',
 deliverables:['A guided session built around one team task','Reusable instructions and a review checklist','A practice exercise your team can repeat'],
 question:'What would you like people to do differently after training?',
 intro:'Pick one task your staff repeat every week. We’ll work through a sample together, compare the result to your standards and practice spotting mistakes before anyone relies on it.',
 scenario:'Two people leave a meeting with different ideas about who promised to call the vendor.',
 steps:['Use fictional meeting notes to draft a list of tasks.','Check each owner and deadline against the original notes. Flag anything that was never agreed.','Have a teammate confirm the open items and run the same exercise independently.'],
 link:'/work#meetings',label:'Try the meeting follow-through demo',ask:'What would you like your team to practice?'}
]
const examples = [
  ...additional,
  {
    id: 'ai-automation', title: 'AI Integration & Workflow Automation Consulting',
    description: 'Beth Aden builds custom GPTs, CRM workflows and follow-up automations, then trains your team to run them.',
    question: 'What did you copy and paste three times this week?',
    intro: 'Show me one task, the tools you use, and where mistakes creep in. We decide which steps need a simple rule, where AI can help, and what a person needs to approve. We test a routine case and an exception together before the team takes over.',
    scenario: 'A customer emails for a repeat quote. Their last order is in your CRM, but today’s request leaves out the quantity.',
    steps: ['The workflow matches the request to a customer record and assigns a follow-up. Unclear matches go to a person.', 'An AI assistant drafts a reply asking for the missing quantity. The salesperson checks the details and sends it.', 'The tracker flags overdue replies. Compare time per inquiry and missed follow-ups before and after the pilot.'],
    link: '/work#invoice', label: 'Try the vendor invoice review demo',
    ask: 'Tell me which task eats up your week and what tools you use.'
  },
  {
    id: 'operations-support', title: 'Fractional Director of Operations for Small Businesses',
    description: 'Beth Aden helps business owners assign decisions, coordinate teams and keep deadlines visible with ongoing remote operations support across the United States.',
    question: 'Does every decision land back on your desk?',
    intro: 'If the team leaves Monday’s meeting with a list of priorities and you spend Friday asking what happened, I can take on the follow-up. We agree on the decisions you want to keep and the ones your team can make.',
    scenario: 'A vendor misses a delivery date. Sales is still promising Friday, purchasing is waiting for an email, and nobody has called the customer.',
    steps: ['Purchasing confirms the earliest delivery date and records it in the shared tracker.', 'The account lead checks the new date against the customer commitment and owns the call back.', 'Only exceptions outside the agreed limits come to you, with a recommendation and a decision deadline.'],
    link: '/articles/turn-a-messy-meeting-into-an-action-plan', label: 'Turn a meeting into an action plan',
    ask: 'Tell me which decision keeps coming back to you.'
  },
  {
    id: 'workflow-systems', title: 'Business Process Improvement & Workflow Design',
    description: 'Beth Aden maps recurring work, builds checklists and automations, and tests the handoffs with the people using them. Start with one process your team needs to fix.',
    question: 'What stops when your go-to person takes a day off?',
    intro: 'I work with the person who knows the process best. We walk through a real example, capture the judgment calls and give another teammate a chance to run it. That test tells us what still needs work.',
    scenario: 'A quote goes out on Tuesday. The customer asks a question, the salesperson gets busy and the follow-up disappears into an inbox.',
    steps: ['Capture the quote, customer, owner and next contact date in one place.', 'Set a reminder for open quotes. Stop reminders when the customer accepts or declines.', 'Use AI to draft a follow-up from approved details. A person checks pricing and terms before sending.'],
    link: '/articles/never-let-a-quote-go-cold', label: 'Try a quote follow-up reminder',
    ask: 'Tell me which process depends on one person.'
  },
  {
    id: 'project-coordination', title: 'Project Rescue, Launch Management & Bid Coordination',
    description: 'Beth Aden coordinates product launches, bids and operational transitions across vendors and internal teams. Get a readiness checklist, owners and a handoff plan.',
    question: 'Who decides whether you’re ready to launch?',
    intro: 'I work backward from the deadline with the people responsible for delivery. We identify the decisions that could stop the project, who can make them and what the next team needs before it can start.',
    scenario: 'The website is ready, but the quantity available for sale is still a guess. Opening checkout now could leave fulfillment with orders it cannot ship.',
    steps: ['The warehouse confirms sellable stock and sends the count to the web lead.', 'The web lead updates availability and places a test order. Fulfillment checks packing and shipping.', 'The launch lead reviews the test result and unresolved issues before deciding whether to open orders.'],
    link: '/work/product-relaunch', label: 'Read the product relaunch case study',
    ask: 'Tell me your deadline and what’s holding it up.'
  }
]

type Props = { params: Promise<{slug:string}> }
export const dynamicParams = false
export function generateStaticParams() { return examples.map(e => ({slug:e.id})) }
function findService(slug:string) {
  const example = examples.find(e=>e.id===slug)
  const service = [...operationsServices,...additional].find(s=>s.id===slug)
  if(!example || !service) notFound()
  return {example,service}
}
export async function generateMetadata({params}:Props) {
  const {example:e}=findService((await params).slug)
  const url='/services/'+e.id
  return {title:e.title,description:e.description,alternates:{canonical:url},
    openGraph:{title:e.title+' — Beth Aden',description:e.description,url,images:['/images/beth-aden-portrait.webp']}}
}
export default async function ServicePage({params}:Props) {
  const {example:e,service}=findService((await params).slug)
  const url='https://www.bethadenai.com/services/'+e.id
  return <Container className="py-12 md:py-16">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'Service','@id':url+'#service',name:e.title,url,serviceType:service.title,
      description:e.description,provider:{'@id':'https://www.bethadenai.com/about#person'},areaServed:'United States'
    })}}/>
    <Link href="/services" className="font-semibold text-[#006b65]">← All services</Link>
    <h1 className="mt-6 max-w-4xl text-4xl tracking-tight md:text-5xl">{e.title}</h1>
    <p className="mt-5 font-semibold text-[#006b65]">Beth Aden · Remote support across the United States</p>
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
      <div>
        <h2 className="text-2xl">{e.question}</h2>
        <p className="mt-4 text-lg text-graphite">{e.intro}</p>
        <h2 className="mt-8 text-2xl">What your team gets</h2>
        <ul className="my-4 list-disc space-y-2 pl-5">{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul>
        <Link className="font-semibold text-[#006b65] underline underline-offset-4" href={e.link}>{e.label} →</Link>
      </div>
      <section className="rounded-2xl bg-navy p-7 text-white">
        <h2 className="text-2xl">A working example</h2>
        <p className="my-5 text-silver">{e.scenario}</p>
        <ol>{e.steps.map((step,i)=><li key={step} className="flex gap-4 border-t border-white/20 py-4"><strong className="text-[#75e5da]">0{i+1}</strong>{step}</li>)}</ol>
      </section>
    </div>
    <div className="mt-8 border-t border-silver pt-6">
      <h2 className="text-2xl">{engagements[e.id].question}</h2>
      <p className="mt-3 max-w-3xl">{engagements[e.id].answer}</p>
      <p className="mt-5 font-semibold">{engagements[e.id].price} · <Link className="text-[#006b65] underline" href="/services#pricing">Compare services</Link></p>
      <Link className="mt-3 inline-block text-[#006b65] underline" href="/assessment">Need help choosing? Explore the $297 assessment</Link>
    </div>
    <div className="mt-10"><Recommendation by={e.id === "workflow-systems" ? "wendy" : "mike"} /></div>
    <section className="mt-10 rounded-xl bg-silver p-7">
      <h2 className="text-2xl">{e.ask}</h2>
      <Link className="mt-5 inline-block rounded-md bg-[#006b65] px-5 py-3 font-semibold text-white" href={'/contact?reason='+e.id+'#contact-form'}>Talk through what’s stuck →</Link>
    </section>
  </Container>
}
