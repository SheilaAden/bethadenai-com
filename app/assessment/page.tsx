import Link from 'next/link'
import { Container } from '@/components/global/Container'
const title='Business Bottleneck Assessment'
const description='Spend 60 minutes with Beth Aden reviewing one recurring business problem. Get three priorities and a personalized 30-day action plan for $297.'
export const metadata={title,description,alternates:{canonical:'/assessment'},openGraph:{title,description,url:'/assessment'}}
export default function Assessment(){
  return <Container className="py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'Service',name:title,description,
      provider:{'@id':'https://www.bethadenai.com/about#person'},
      offers:{'@type':'Offer',price:297,priceCurrency:'USD',url:'https://www.bethadenai.com/assessment'}
    })}}/>
    <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="mb-4 font-semibold text-[#006b65]">One workflow · 60 minutes · $297 USD</p>
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-6 text-xl">A quote goes out. A week passes. You’re the only one who notices nobody followed up.</p>
        <p className="mt-4">Bring me one example like that. We’ll walk through where it started, who had it last, and what stopped the next person from acting.</p>
        <h2 className="mt-8 text-2xl">What you’ll take back to your team</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          <li>A map of where work stalls and which decisions still depend on you.</li>
          <li>Three fixes in priority order, including where AI or automation could help and what needs human review.</li>
          <li>A written 30-day plan with suggested owners and a way to check progress.</li>
        </ul>
      </div>
      <aside className="rounded-2xl bg-navy p-7 text-white md:p-9">
        <h2 className="text-2xl text-white">Work with me one-on-one</h2>
        <p className="my-5">Tell me which task keeps coming back to you. Leave out customer names and confidential records. I’ll reply within 1–2 business days to confirm fit, scheduling and payment details.</p>
        <Link href="/contact?reason=assessment#contact-form" className="inline-block rounded-md bg-white px-5 py-3 font-semibold text-navy">Request my $297 assessment →</Link>
        <p className="mt-4 text-sm text-silver">No charge when you inquire. Implementation is separate. You can apply the $297 toward an implementation project with me. We’ll confirm the credit in your proposal.</p>
      </aside>
    </div>
    <p className="mt-10">Unsure where to start? <Link href="/quiz" className="font-semibold text-[#006b65] underline">Take the free seven-question quiz</Link></p>
  </Container>
}