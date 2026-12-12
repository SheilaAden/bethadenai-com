'use client'

import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/global/Container'
import { Section } from '@/components/global/Section'
import styles from './LaunchWorkflow.module.css'

const stages = [
  {
    name: 'Inventory',
    status: 'Count in progress',
    blocker: 'The warehouse count needs to match the quantities listed for sale.',
    owner: 'Inventory lead',
    next: 'Verify launch stock and share the count with the web and fulfillment teams.',
    waiting: 'Website and fulfillment, for the confirmed quantities.',
    handoff: { update: 'Confirmed stock counts', to: 'Website and Fulfillment' },
  },
  {
    name: 'Website',
    status: 'Waiting on inventory',
    blocker: 'The product pages need confirmed quantities before checkout can go live.',
    owner: 'Web lead',
    next: 'Use the confirmed counts to set availability and run a test checkout.',
    waiting: 'Launch lead, for the checkout go-ahead.',
    handoff: { update: 'Checkout test result', to: 'Launch lead' },
  },
  {
    name: 'Fulfillment',
    status: 'Waiting on checkout',
    blocker: 'Packing and shipping need to be tested before orders open.',
    owner: 'Fulfillment lead',
    next: 'Pack a test order and verify the label, shipping rate, and tracking update.',
    waiting: 'Launch lead, for confirmation that orders are ready to ship.',
    handoff: { update: 'Shipping test result', to: 'Launch lead' },
  },
]

export function LaunchWorkflow() {
  const [selection, setSelection] = useState<number | null>(null)
  const [done, setDone] = useState(0)
  const active = selection ?? 0
  const actions = ['Confirm stock counts', 'Pass test checkout', 'Verify test shipment']
  const results = ['Stock confirmed', 'Checkout passed', 'Shipping verified']
  const complete = done === stages.length
  function advance() {
    const next = complete ? 0 : done + 1
    setDone(next)
    setSelection(Math.min(next, stages.length - 1))
  }
  const stage = stages[active]

  return (
    <Section background="navy" id="launch-workflow" className="scroll-mt-[72px] text-white">
      <Container>
        <div className={styles.layout}>
          <div>
            <h2 className="text-3xl md:text-4xl">What’s holding up the launch?</h2>
            <p className="mt-4 max-w-xl text-silver">
              Try a sample launch. Confirm inventory, test checkout and verify shipping. Select any team to see who owns the next step.
            </p>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20" aria-hidden="true">
              <div className="h-full bg-teal motion-safe:transition-all motion-safe:duration-500" style={{width: (done / stages.length * 100) + '%'}} />
            </div>
            <p className="mt-2 text-sm text-white" role="status">
              {complete ? '✓ Ready to launch' : done + ' of 3 checks complete'}
            </p>

            <div className={styles.scene} role="group" aria-label="Launch teams">
              {stages.map(({ name, status }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={index === active}
                  aria-controls="launch-workflow-detail"
                  className={styles.card}
                  onClick={() => setSelection(index)}
                >
                  <span className={styles.name}>{name}</span>
                  <span className={styles.status}><span aria-hidden="true" style={{color: index < done ? '#75f4cd' : index === done ? '#ffd683' : '#ffaba8'}}>● </span>
                    {index < done ? results[index] : index === done ? 'Ready to check' : status}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.detail} id="launch-workflow-detail" aria-live="polite" aria-atomic="true">
            <h3 className="text-2xl">{stage.name}</h3>
            {active < done ? <p className="mt-3 font-semibold text-[#006b65]">✓ {results[active]} · {stage.owner}</p> : <>
            <p className="mt-3 text-graphite">{active === done ? 'This check is ready for ' + stage.owner.toLowerCase() + ' review.' : stage.blocker}</p>
            <dl className={styles.facts}>
              <div><dt>Owner</dt><dd>{stage.owner}</dd></div>
              <div><dt>Next step</dt><dd>{stage.next}</dd></div>
              <div><dt>Waiting on it</dt><dd>{stage.waiting}</dd></div>
            </dl>

            <div key={active} className={styles.handoff}>
              <p className={styles.handoffTitle}>Next handoff</p>
              <p className={styles.handoffUpdate}>{stage.handoff.update}</p>
              <div className={styles.route}>
                <span>{stage.name}</span>
                <span className={styles.track} aria-hidden="true">
                  {selection !== null && <span className={styles.signal} />}
                </span>
                <span className="sr-only">to</span>
                <span>{stage.handoff.to}</span>
              </div>
            </div>
            </>}
            <button type="button" className="mt-6 cursor-pointer rounded-md bg-[#006b65] px-5 py-3 font-semibold text-white hover:bg-[#005650]"
              onClick={complete || active === done ? advance : () => setSelection(done)}>
              {complete ? 'Try again' : active === done ? actions[done] : 'Go to ' + stages[done].name}
            </button>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export function ClarityBoard() {
  const [sorted, setSorted] = useState(false)
  const [manual, setManual] = useState(false)
  const board = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (manual || sorted || !board.current || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        timer = window.setTimeout(() => setSorted(true), 1800)
      }
    }, { threshold: 0.35 })
    observer.observe(board.current)
    return () => { observer.disconnect(); window.clearTimeout(timer) }
  }, [sorted, manual])
  return (
    <section className="ba-board">
      <Container>
        <div className="ba-grid" ref={board}>
          <div>
            <p className="ba-label">A launch in three handoffs</p>
            <h2 className="text-3xl md:text-4xl">From chaos to clarity</h2>
            <p className="my-5 max-w-md text-silver">Three messages land in your inbox. Here’s how I turn them into a plan your team can run without waiting on you.</p>
            <button type="button" className="cursor-pointer rounded-md border border-teal px-4 py-2 font-semibold hover:bg-white/10" onClick={() => { setManual(true); setSorted(!sorted) }}>
              {sorted ? 'Show the original messages' : 'Organize the work →'}
            </button>
          </div>
          <div className="ba-stack" data-sorted={sorted} aria-live="polite">
            {[
              ['How many can we sell?', 'Inventory lead', 'Confirm available stock', '9 AM'],
              ['Can we open checkout?', 'Web lead', 'Run a test purchase', '11 AM'],
              ['Did that order ship?', 'Fulfillment lead', 'Verify tracking', '2 PM'],
            ].map(([question, owner, task, time], i) => (
              <div className="ba-note" key={owner}>
                <span>{sorted ? '0' + (i+1) : '?'}</span>
                <div><small>{sorted ? owner : 'Inbox · Follow up'}</small><strong>{sorted ? task : question}</strong></div>
                {sorted && <b>{time}</b>}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
