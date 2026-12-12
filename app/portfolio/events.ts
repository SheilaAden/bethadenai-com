export function recordPortfolio(event:string) {
  void fetch('/api/portfolio-event', {method:'POST',body:event,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
}
