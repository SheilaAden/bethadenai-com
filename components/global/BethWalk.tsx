'use client'

import { useEffect, useRef, useState } from 'react'

function Beth({rush}: {rush:boolean}) {
  return <svg viewBox="0 0 160 172" width="160" height="172" fill="#ffc49f" stroke="#301f31" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="80" cy="163" rx="35" ry="4" fill="#000" opacity=".26" stroke="none"/>
    <g data-body="">
      {[0,1].map(i=><g key={i} data-leg="">
        <path d="M73 110 L88 110 86 135 Q81 141 74 136Z" fill={i?'#354362':'#202b43'}/>
        <g data-shin="">
          <path d="M74 133 Q80 127 86 133 L84 155 H75Z" fill={i?'#354362':'#202b43'}/>
          <path d="M74 153 L84 153 Q87 157 94 157 Q99 158 97 162 H73Z" fill="#fffaf2"/>
          <path d="M75 158 H82" stroke="#b23a59"/>
        </g>
      </g>)}
      <g data-torso="">
        <g data-far="">
          <path d="M89 83 L106 98 119 82" fill="none" strokeWidth="11"/>
          <path d="M89 83 L106 98 119 82" fill="none" stroke="#ffc49f" strokeWidth="7"/>
          {rush ? <g transform="rotate(16 118 80)">
            <path d="M105 77 L108 48 132 50 130 80Z" fill="#fff"/>
            <path d="M112 55h14m-15 6h11" stroke="#789"/>
            <path d="M101 65H132V87H101Z" fill="#ffc454"/>
          </g> : <g>
            <path d="M110 65H130L127 89H113Z" fill="#fff"/>
            <path d="M109 65H131V69H109Z" fill="#243249"/>
            <path d="M112 73H129L128 82H113Z" fill="#00877f"/>
            <path d="M117 60q-5 -4 0 -9m7 9q-5 -4 0 -9" stroke="#fff" fill="none" opacity=".7"/>
          </g>}
          <ellipse cx="116" cy="84" rx="6" ry="5"/>
        </g>
        <path d="M70 75Q56 80 58 92L68 95L64 112Q79 118 96 111L94 99Q102 92 94 81L87 76Z" fill="#941d43"/>
        <path d="M73 69L72 78L82 87L89 77L86 66Z"/>
        <path d="M68 108Q80 112 93 108" fill="none" stroke="#ce5470"/>
        <g data-arm="">
          <path d="M63 89L62 106 80 113" fill="none" strokeWidth="12"/>
          <path d="M63 89L62 106 80 113" fill="none" stroke="#ffbb96" strokeWidth="8"/>
          <path d="M61 94q5 2 0 5t2 5m5 2 1 4" stroke="#695069" fill="none"/>
          <path d="M73 107l-3 8" stroke="#f5c466" strokeWidth="4"/>
          <ellipse cx="81" cy="113" rx="6" ry="5"/>
        </g>
        <g data-head="">
          <path fill="#bcb4b0" d={rush?'M105 34Q104 2 68 10Q49 8 38 25L15 18Q21 30 35 34L4 45Q15 54 35 50L15 70Q39 75 45 62Q43 83 65 84L104 72Z':'M109 48Q122 15 86 9Q48 3 47 41Q49 63 38 70Q49 80 56 73Q53 85 67 88L102 77Q116 74 111 66Z'}/>
          <path d="M61 37Q63 14 89 19Q111 21 109 45L112 51L108 54Q106 72 88 74Q70 74 63 59Q52 58 55 48Q56 44 62 46Z"/>
          <path d="M91 19Q83 37 66 43Q61 53 70 70Q53 68 52 49Q42 20 68 12Q98 0 111 29L115 43Q100 39 91 19Z" fill="#ede5da"/>
          <path d="M57 47Q53 24 79 16M62 40Q73 37 84 23M95 17L106 33" stroke="#fffaf2" strokeWidth="3" fill="none"/>
          <circle cx="60" cy="59" r="4" fill="#f5ce74"/>
          <ellipse cx="76" cy="56" rx="6" ry="3" fill="#ef897c" stroke="none"/>
          {rush ? <>
            {[82,102].map(x=><g key={x}><ellipse cx={x} cy="46" rx="6" ry="8" fill="white"/><circle cx={x+2} cy="46" r="3" fill="#327b7c"/></g>)}
            <path d="M74 36L85 32M99 32L108 36" fill="none"/>
            <ellipse cx="94" cy="62" rx="5" ry="6" fill="#67223e"/>
            <path d="M43 34Q28 49 41 50Q46 49 43 34Z" fill="#71eaff"/>
          </> : <>
            <path d="M62 40L72 43M72 41Q83 38 93 41Q93 56 82 54Q72 54 72 41ZM94 43H97M97 41Q106 39 113 42Q112 54 104 54Q97 54 97 41Z" fill="#172439"/>
            <path d="M77 47L81 43M101 47L105 43" stroke="white"/>
            <path d="M84 59Q92 62 101 58Q95 71 84 59Z" fill="white" stroke="#952846"/>
          </>}
        </g>
      </g>
    </g>
  </svg>
}

export function BethWalk({organize,replay}: {organize:()=>void; replay:()=>void}) {
  const stage = useRef<HTMLDivElement>(null)
  const [mode,setMode] = useState<'idle'|'play'|'pause'|'end'>('idle')
  const elapsed = useRef(0)
  const sorted = useRef(false)
  useEffect(()=>{
    const root=stage.current
    if(!root || mode!=='idle') return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)){
      setMode('end')
      return
    }
    const observer=new IntersectionObserver(([e])=>{
      if(e.isIntersecting && e.intersectionRatio>=.45) setMode('play')
    },{threshold:.45})
    observer.observe(root)
    return ()=>observer.disconnect()
  },[mode])
  useEffect(()=>{
    if(mode!=='play'||!stage.current) return
    const root=stage.current
    const actors=root.querySelectorAll<HTMLElement>('[data-actor]')
    const papers=root.querySelectorAll<HTMLElement>('[data-paper]')
    let frame=0, last=performance.now()
    function draw(now:number){
      elapsed.current+=Math.min(64,now-last)
      last=now
      const t=elapsed.current, width=root.clientWidth
      const rush=t<2750
      if(!rush&&!sorted.current){sorted.current=true;organize()}
      const actor=actors[rush?0:1]
      actors[rush?1:0].style.visibility='hidden'
      actor.style.visibility='visible'
      const stop=Math.max(70,width/2-62)
      const progress=Math.max(0,Math.min(1,(t-3080)/3600))
      const x=rush?-100+(width+260)*t/2750:width+100-(width+100-stop)*progress
      const phase=(rush?t/330:progress* Math.max(3,Math.round((width+100-stop)/115)))*2*Math.PI
      const swing=Math.sin(phase), intensity=rush?1:Math.min(1,(1-progress)*9)
      const bounce=Math.abs(Math.cos(phase))*intensity
      actor.style.transform='translate3d('+(x-80)+'px,0,0) scaleX('+(rush?1:-1)+')'
      function pose(part:string,value:string,i=0){
        actor.querySelectorAll('[data-'+part+']')[i].setAttribute('transform',value)
      }
      pose('body','translate(0 '+(-bounce*(rush?8:3))+')')
      pose('torso','rotate('+(rush?17+swing*3:0)+' 80 110)')
      pose('head','rotate('+(rush?-11+swing*6:-4+bounce*3)+' 80 73)')
      pose('arm','rotate('+(rush?25+56*swing:12+30*swing*intensity)+' 63 88)')
      pose('far','rotate('+(rush?-22*swing:0)+' 89 83)')
      for(let i=0;i<2;i++){
        const dir=i?1:-1
        pose('leg','rotate('+((rush?50:29)*swing*dir*intensity+dir*6)+' 80 110)',i)
        pose('shin','rotate('+(Math.max(0,dir*Math.cos(phase))*(rush?69:22)*intensity)+' 80 135)',i)
      }
      papers.forEach((paper,i)=>{
        paper.style.visibility=rush?'visible':'hidden'
        paper.style.transform='translate('+(x-64-i*34)+'px,'+(46+i*27+19*Math.sin(t/145+i))+'px) rotate('+(t/5+i*72)+'deg)'
      })
      if(progress===1) setMode('end')
      else frame=requestAnimationFrame(draw)
    }
    frame=requestAnimationFrame(draw)
    return ()=>cancelAnimationFrame(frame)
  },[mode,organize])
  return <div ref={stage} className="relative mt-4 h-[178px] overflow-hidden border-b border-white/25">
    <div aria-hidden="true">
      {[true,false].map(rush=><div key={String(rush)} data-actor="" className="absolute bottom-0 left-0 invisible w-[160px]" style={mode==='end'&&!rush?{visibility:'visible',left:'max(-10px, calc(50% - 142px))',transform:'scaleX(-1)'}:undefined}>
        <Beth rush={rush}/>
      </div>)}
      {['#fff','#ffce69','#9ef5ea'].map(color=><div key={color} data-paper="" className="invisible absolute left-0 top-0 h-6 w-5 rounded-sm p-1" style={{background:color}}>
        <div className="h-2 border-y border-navy/60"/>
      </div>)}
      {mode==='end'&&<span className="absolute left-1/2 top-8 rounded-2xl rounded-bl-none bg-white px-4 py-2 font-bold text-navy motion-safe:animate-[ba-rise_.32s_ease-out]">Handled.</span>}
    </div>
    <button type="button" className="absolute bottom-1 right-0 cursor-pointer rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white hover:underline" onClick={()=>{
      if(mode==='end'){replay();elapsed.current=0;sorted.current=false}
      setMode(mode==='play'?'pause':'play')
    }}>{mode==='play'?'Pause':mode==='pause'?'Resume':mode==='end'?'↻ Replay Beth':'Play Beth'}</button>
  </div>
}
