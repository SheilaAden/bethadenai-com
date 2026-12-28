const allowed = new Set(['quiz-start','quiz-complete','quiz-view','pricing-click','assessment-view','assessment-request','calculator-click','stan-click','service-view','demo-inquiry','service-custom-gpt','service-training','service-operations-support','service-workflow-systems','service-ai-automation','service-project-coordination','estimate','demo-launch','demo-field','demo-calculator','demo-books','demo-meetings','demo-invoice','demo-brief'])
export async function POST(request:Request) {
  if(Number(request.headers.get('content-length'))>40) return new Response(null,{status:413})
  const event=await request.text()
  if(!allowed.has(event)) return new Response(null,{status:400})
  console.info('[portfolio]',event)
  return new Response(null,{status:204})
}
