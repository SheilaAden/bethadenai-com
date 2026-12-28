'use client'
import Link from 'next/link'
import {useState,useRef} from 'react'
import { recordPortfolio } from '../portfolio/events'
const questions=[
 'How often does routine work wait for your approval?',
 'How often does a teammate ask you to explain a decision you’ve already made?',
 'How often does a quote or customer request sit unanswered because nobody owns the next step?',
 'How often does work arrive without the details the next person needs?',
 'How often do you copy the same information between tools?',
 'How often does someone rebuild a recurring report by hand?',
 'Which change would make the biggest difference next week?'
]
const fixes=[
 ['Approvals depend on you','Pick one routine decision. Write down what your team can approve, when to call you, and a real example of each.','Count how many times that decision comes back to you over the next five workdays.','operations-support','Explore operations support'],
 ['Work gets lost between people','Take the last five open requests. Give each one a named owner, a next action and a due date. Ask each owner to confirm.','On Friday, count overdue actions and requests without an owner.','workflow-systems','Explore workflow design'],
 ['Repetitive tasks eat up time','Time one recurring report. Create a reusable template and test it with sample data. Keep someone responsible for reviewing the output.','Compare minutes spent preparing and correcting the next three reports.','ai-automation','Explore AI and automation'],
 ['No recurring problem stands out','Pick one process that runs smoothly and ask a teammate to follow its instructions without your help.','Record any questions they have and add the answers to your checklist.','workflow-systems','Explore team handoffs']
]
function diagnose(a:number[]){
 const scores=[a[0]+a[1],a[2]+a[3],a[4]+a[5]]
 const high=Math.max(...scores)
 const tied=scores.filter(s=>s===high).length>1
 const choice=scores[a[6]]===high?a[6]:scores.indexOf(high)
 return {choice:high===0?3:choice,high,tied}
}
export default function Quiz(){
 const [answers,set]=useState<number[]>([])
 const started=useRef(false)
 const box=useRef<HTMLDivElement>(null)
 const n=answers.length
 function move(next:number[]){
   if(n===7 && !next.length)started.current=false
   if(!started.current && next.length){started.current=true;recordPortfolio('quiz-start')}
   if(next.length===7)recordPortfolio('quiz-complete')
   set(next)
   requestAnimationFrame(()=>box.current?.focus())
 }
 const {choice,high,tied}=n===7?diagnose(answers):{choice:3,high:0,tied:false}
 const [title,step,measure,slug,label]=fixes[choice]
 return <div ref={box} tabIndex={-1} className="scroll-mt-24 rounded-2xl border border-silver bg-white p-6 shadow-sm focus:outline-none md:p-9">
 {n<7?<><div className="flex items-center justify-between gap-4"><strong className="text-[#006b65]">Question {n+1} of 7</strong>
 {n>0&&<button className="cursor-pointer underline" onClick={()=>move(answers.slice(0,-1))}>← Back</button>}</div>
 <div className="my-5 flex gap-1" aria-hidden="true">{questions.map((q,i)=><span key={q} className={'h-2 flex-1 rounded '+(i<=n?'bg-[#006b65]':'bg-silver')}/>)}</div>
 <fieldset><legend className="mb-5 text-2xl font-semibold">{questions[n]}</legend>
 <div className="grid gap-3" key={n}>{(n===6?['Fewer decisions waiting on me','Clearer ownership and handoffs','Less repetitive work']:['Never','Once or twice','Weekly','Most workdays']).map((item,i)=>
 <button key={item} type="button" className="cursor-pointer rounded-lg border border-silver px-5 py-4 text-left font-semibold hover:border-teal hover:bg-silver focus-visible:ring-2" onClick={()=>move([...answers,i])}>{item}</button>)}</div></fieldset></>:
 <div aria-live="polite">
 <p className="font-semibold text-[#006b65]">Your starting point</p><h2 className="my-4 text-3xl">{title}</h2>
 <p className="text-sm text-graphite">{high===0?'You reported no delays in these six situations.':tied?'Several areas tied. Your priority breaks the tie when it matches, otherwise the first tied area is shown.':'These two questions had the highest combined frequency.'}</p>
 <div className="mt-5 space-y-3">{['Approvals','Handoffs','Repetitive work'].map((name,i)=>{
 const score=answers[i*2]+answers[i*2+1]
 return <div key={name}><div className="flex justify-between text-sm font-semibold"><span>{name}</span><span>{score} / 6</span></div><div className="mt-1 h-2 overflow-hidden rounded bg-silver"><div className="h-full bg-[#006b65]" style={{width:score/6*100+'%'}} /></div></div>
 })}</div>
 <p className="mt-3 text-sm text-graphite">Each pair of answers scores 0 to 3 points per question, from never to most workdays. Higher scores mean more frequent delays. Your last answer helps resolve ties.</p>
 <h3 className="mt-6 text-xl">Try this week</h3><p className="mt-2">{step}</p>
 <h3 className="mt-5 text-xl">Check the result</h3><p className="mt-2">{measure}</p>
 <Link className="mt-5 inline-block font-semibold text-[#006b65] underline" href={'/services/'+slug}>{label} →</Link>
 <div className="my-7 rounded-xl bg-navy p-6 text-white"><h3 className="text-xl text-white">Want a plan for your business?</h3>
 <p className="my-3">Spend 60 minutes with me and get three priorities and a written 30-day action plan.</p>
 <Link className="font-semibold text-[#86e6dc] underline" href="/assessment">See the $297 assessment →</Link></div>
 <button className="cursor-pointer underline" onClick={()=>move([])}>Start over</button>
 </div>}</div>
}