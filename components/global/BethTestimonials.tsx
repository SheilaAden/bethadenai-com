import { Container } from '@/components/global/Container'

const voices = {
  mike: {
    name: 'Mike Pekkarinen', context: '',
    quote: 'Astute business leader who understands both strategy and execution.',
  },
  erin: {
    name: 'Erin Mercer', context: 'Legacy Practice Transitions',
    quote: 'What sets Beth apart is her ability to connect strategy with execution.',
  },
  patty: {
    name: 'Patty Carter', context: 'Heartland Realty',
    quote: 'Beth helped elevate my overall marketing approach—offering direction that enhanced visibility, branding, and client engagement.',
  },
  wendy: {
    name: 'Wendy Greenlee', context: 'Court Reporter',
    quote: 'Beth has built custom AI chats tailored specifically to my workflow, which have significantly improved my efficiency and accuracy.',
  },
}

type Voice = keyof typeof voices

export function Recommendation({ by }: { by: Voice }) {
  const {name, context, quote} = voices[by]
  return (
    <figure className="flex flex-col justify-between gap-5 rounded-xl border border-silver border-l-4 border-l-[#00877f] bg-white p-6 text-navy md:p-8">
      <blockquote className="text-lg leading-relaxed md:text-xl">“{quote}”</blockquote>
      <figcaption>
        <strong className="block text-[#006b65]">{name}</strong>
        {context && <span className="text-sm text-graphite">{context}</span>}
      </figcaption>
    </figure>
  )
}

export function BethTestimonials() {
  return (
    <section id="testimonials" aria-labelledby="voices-title" className="scroll-mt-20 bg-navy py-12 md:py-16">
      <Container>
        <h2 id="voices-title" className="mb-8 text-3xl text-white md:text-4xl">What It’s Like to Work With Beth</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Recommendation by="mike" />
          <Recommendation by="erin" />
          <Recommendation by="patty" />
          <Recommendation by="wendy" />
        </div>
      </Container>
    </section>
  )
}
