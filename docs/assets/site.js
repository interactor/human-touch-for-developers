const {key,file,digest}=document.body.dataset
const root='/human-touch-for-developers/'
const english=document.documentElement.lang==='en'
const alternate=document.querySelector('.language')
const basic=alternate.href
const pairs=[
  ['coach/#통합-학습-코치','en/worksheets/#coach'],
  ['week-5/#말하지-않고-이어-보기','en/week-5/#a-silent-remote'],
  ['week-6/#질문-뒤에-숨은-질문','en/week-6/#the-question-behind-the-question'],
  ['meeting/#찾아-달라고-했는데','en/week-8/#i-asked-you-to-find-it'],
  ['week-10/#지난번-것으로-드릴까요','en/week-10/#the-usual'],
  ['worksheets/#첫-행동-실습','en/week-10/#keep-a-taste-note'],
  ['worksheets/#무엇을-남길-것인가','en/picks/'],
  ['worksheets/#처음과-마지막','en/week-12/#try-a-different-field'],
  ['worksheets/#취향-노트','en/worksheets/']
]
function jump(){
  let id
  try{ id=decodeURIComponent(location.hash.slice(1)) }
  catch{ return }
  const pair=pairs.find(p=>p.includes(location.pathname.slice(root.length)+(id?'#'+id:'')))
  alternate.href=pair?root+pair[english?0:1]:basic
  if(!key || key==='en/') alternate.hash=location.hash
  const target=document.getElementById(id)
  document.getElementById('return')?.remove()
  if(!target) return
  for(let node=target.parentElement;node;node=node.parentElement){
    if(node.tagName==='DETAILS') node.open=true
  }
  const args=new URLSearchParams(location.search)
  const from=args.get('from'),ref=args.get('ref')
  if(from && /^[a-z0-9/-]+$/.test(from) && /^\d+$/.test(ref)){
    const back=document.createElement('a')
    back.id='return'
    back.textContent=from.startsWith('en/')?'↩ Back to the passage':'↩ 읽던 문장으로'
    back.href=root+from+'/#cite-'+ref
    target.after(back)
  }
  if(target.id.startsWith('cite-'))target.focus({preventScroll:true})
  target.scrollIntoView()
}
window.addEventListener('hashchange',jump)
jump()
const toc=document.querySelector('.toc')
if(toc) toc.open=matchMedia('(min-width: 1001px)').matches
const reply=document.querySelector('.reply')
if(reply){
  const after=document.querySelector('.after')
  const words=reply.querySelector('textarea')
  window.addEventListener('pagehide',()=>{
    words.value=''
    after.hidden=true
  })
  reply.hidden=false
  reply.onsubmit=event=>{
    event.preventDefault()
    if(!words.value.trim()) return words.focus()
    after.hidden=false
    after.focus()
  }
}
for(const button of document.querySelectorAll('.choices button')){
  button.hidden=false
  button.onclick=()=>{
    button.closest('details').open=false
    document.querySelector('.choices summary').focus()
  }
}
async function latest(){
  const res=await fetch('https://raw.githubusercontent.com/interactor/human-touch-for-developers/main/'+file,{credentials:'omit',referrerPolicy:'no-referrer'})
  if(!res.ok) throw Error('HTTP '+res.status)
  const source=(await res.text()).replaceAll('\r\n','\n')
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(source))
  if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===digest) return
  const {refresh}=await import('./live.js'+new URL(import.meta.url).search)
  await refresh(source,key,file)
  jump()
}
latest().catch(()=>console.warn(english?'Using the published edition.':'게시된 판으로 읽습니다.'))
