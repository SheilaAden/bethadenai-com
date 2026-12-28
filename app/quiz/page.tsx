import Quiz from './Quiz'
import { Container } from '@/components/global/Container'
const title='Free Business Bottleneck Quiz'
const description='Answer seven questions about approvals, handoffs and repetitive work. Get one practical fix for this week without sharing your email.'
export const metadata={title,description,alternates:{canonical:'/quiz'},openGraph:{title,description,url:'/quiz'}}
export default function Page(){
 return <Container className="py-12"><div className="mx-auto max-w-3xl">
 <p className="font-semibold text-[#006b65]">{title}</p>
 <h1 className="my-5 text-4xl md:text-5xl">What’s slowing your business down?</h1>
 <p className="mb-7 text-graphite">Think about the past month. Your answers stay on this page. No email required.</p>
 <Quiz/>
 </div></Container>
}