'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'
import {recordPortfolio} from '@/app/portfolio/events'
export function SiteEvents(){
 const path=usePathname()
 useEffect(()=>{
   if(path==='/assessment') recordPortfolio('assessment-view')
   if(path==='/quiz') recordPortfolio('quiz-view')
   if(path==='/services') recordPortfolio('service-view')
   if(/^\/services\/(custom-gpt|training|operations-support|workflow-systems|ai-automation|project-coordination)$/.test(path))recordPortfolio('service-'+path.split('/')[2])
   const seen=new Set<string>()
   function count(event:Event){
     if(!(event.target instanceof Element)) return
     const demo=event.target.closest<HTMLElement>('[data-demo]')?.dataset.demo
     if(path==='/work' && demo && !seen.has(demo) && event.target.closest('button,input,summary')){
       seen.add(demo)
       recordPortfolio('demo-'+demo)
     }
     const link=event.target.closest('a')
     if(!link||event.type!=='click')return
     if(link.hostname==='stan.store')recordPortfolio('stan-click')
     if(link.hash==='#profit-calculator')recordPortfolio('calculator-click')
     if(link.hash==='#pricing')recordPortfolio('pricing-click')
     if(link.pathname==='/contact' && link.search.includes('reason=assessment'))recordPortfolio('assessment-request')
     if(link.pathname==='/contact' && demo)recordPortfolio('demo-inquiry')
   }
   document.addEventListener('click',count,true)
   document.addEventListener('change',count,true)
   return ()=>{document.removeEventListener('click',count,true);document.removeEventListener('change',count,true)}
 },[path])
 return null
}