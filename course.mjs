import { marked } from 'marked'
import Slugger from 'github-slugger'

export const root = '/human-touch-for-developers/'
export const git = 'https://github.com/interactor/human-touch-for-developers'
export const weeks = Array.from({length:12}, (_,i) => 'week-' + (i+1))
export const files = {
  'README.md':'preface', 'curriculum.md':'guide', 'english.md':'en/preface',
  'week-1.md':'theatre', 'week-8.md':'meeting', 'templates.md':'worksheets',
  'reading-list.md':'sources', 'glossary.md':'glossary', 'modules.md':'modules',
  'acceptance.md':'check', 'CONTRIBUTING.md':'contribute', 'LICENSE.md':'license',
  'learner-state/README.md':'notes', 'learner-state/progress-template.md':'journal',
  'skills/README.md':'coach', 'skills/human-touch-coach/NOTES.md':'coach/notes',
  'skills/human-touch-coach/INDEX.md':'coach/index-guide'
}
for (const skill of ['human-touch-coach','brand-judgment','capstone-evidence','conceptual-models',
  'conversation-action','discovery-habits','fast-thinking-slow-judgment','positioning','tutor-protocol','user-interviews']) {
  files['skills/'+skill+'/SKILL.md'] = 'coach/'+skill
}
export const url = key => root + key.replace(/(?=[^/])([^/]+)$/, '$1/')
export const plain = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]))
export const en = key => key.startsWith('en/')
export const local = key => key.replace(/^en\//,'')
export const link = (key,title,hash='') => '<a href="'+url(key)+hash+'">'+plain(title)+'</a>'

const breaks = {
  'README.md':{'첫 10분':'start','왜 지금 이런 스터디인가':'together'},
  'curriculum.md':{'평가 기준표와 발표 형식':'review','컴퓨터가 사라진 뒤에 남는 것':'closing'},
  'english.md':{'First ten minutes':'en/start','Reading guide':'en/guide','What would you keep?':'en/picks',
    'Worksheet':'en/worksheets','Final review':'en/review','Paper lesson':'en/paper',
    'What remains when the computer disappears':'en/closing'}
}
weeks.forEach((key,i)=>{
  breaks['curriculum.md'][(i+1)+'장']=key
  breaks['english.md']['Chapter '+(i+1)]='en/'+key
})

// GitHub shows a banner where the web edition already has its own header. Put the plain title back.
const titles={'README.md':'# human-touch-for-developers','english.md':'# Human Touch for Developers'}
export const manuscript=(file,source)=>titles[file]
  ? source.replace(/<!-- github-header -->[\s\S]*?<!-- \/github-header -->/,titles[file]) : source

// Preserve the source order and GitHub's per-file heading IDs across page boundaries.
export function split(file,source) {
  let key=files[file]
  const parts={[key]:''}
  for(const line of manuscript(file,source).replace(/^---\n[\s\S]*?\n---\n/,'').split('\n')){
    const title = line.match(/^#{2,3} (.+)$/)?.[1]
    if (Object.hasOwn(breaks[file]||{},title)) key=breaks[file][title]
    parts[key]=(parts[key]||'')+line+'\n'
  }
  if(Object.keys(parts).length!==1+Object.keys(breaks[file]||{}).length) throw Error('Missing section in '+file)
  return parts
}

export function chapters(doc,file,source,index,clean) {
  const slug=new Slugger()
  index[file]={}
  return Object.entries(split(file,source)).map(([key,md])=>{
    const box=doc.createElement('div')
    // Retain legacy GitHub bookmarks in static and live pages without allowing arbitrary attributes.
    const aliases=[]
    const body=md.replace(/<a name="([a-z가-힣0-9-]+)"><\/a>/g,(_,id,offset)=>{
      const count=marked.lexer(md.slice(0,offset)).filter(token=>token.type==='heading').length
      aliases.push([id, count-1])
      return ''
    })
    // Korean particles after a closing parenthesis defeat CommonMark's delimiter rule.
    box.innerHTML=clean(marked.parse(body).replace(/\*\*([^*<>\n]+\))\*\*(?=[가-힣])/g,'<strong>$1</strong>'))
    if (key==='en/worksheets'){
      const coach=[...box.querySelectorAll('p')].find(p=>p.textContent.startsWith('Optional coach.'))
      if(coach) coach.id='coach'
    }
    const heads=[...box.querySelectorAll('h1,h2,h3,h4,h5,h6')]
    for(const h of heads){
      h.id=slug.slug(h.textContent)
      index[file][h.id]=key
    }
    const week=weeks.indexOf(local(key))+1
    const top=heads[0]
    if (!top) throw Error('Missing title in '+key)
    const question=week && top.nextElementSibling
    const title=(question || top).textContent.trim()
    const level=Number(top.tagName[1])
    for(const h of heads){
      if(h===top || h===question) continue
      const n=Math.max(2,Number(h.tagName[1])-level+1-(week && !en(key) ? 1 : 0))
      h.outerHTML='<h'+n+' id="'+h.id+'">'+h.innerHTML+'</h'+n+'>'
    }
    if(week){
      top.outerHTML='<div class="folio" id="'+top.id+'">'+top.textContent+'</div>'
      question.outerHTML='<h1 id="'+(question.id||'question')+'">'+plain(title)+'</h1>'
    }else{
      top.outerHTML='<h1 id="'+top.id+'">'+top.innerHTML+'</h1>'
    }
    for(const [id,position] of aliases){
      const anchor=doc.createElement('span')
      anchor.id=id
      box.querySelector('[id="'+heads[position].id+'"]').prepend(anchor)
      index[file][id]=key
    }
    return {key,file,week,title,box,md}
  })
}

export function render({key,file,box},index){
  const english=en(key)
  let ref=0
  for(const a of box.querySelectorAll('a[href]')){
    const href=decodeURI(a.getAttribute('href'))
    if(/^https?:\/\//.test(href)) continue
    const u=new URL(href,'https://book.invalid/'+file)
    const dest=decodeURI(u.pathname.slice(1))
    const id=decodeURIComponent(u.hash.slice(1))
    const page=id? index[dest]?.[id]:files[dest]
    if(!page) throw Error(key+' → '+href)
    const note=a.parentNode.tagName==='SUP'
    if(english && !en(page) && dest!=='acceptance.md'){
      a.setAttribute('hreflang','ko')
      a.setAttribute('title','In Korean')
    }
    if(note){
      a.id='cite-'+(++ref)
      a.setAttribute('aria-label',(english?'Note ':'각주 ')+a.textContent)
    }
    a.setAttribute('href',(key===page && !note && id?'':url(page))+
      (note?'?from='+key+'&ref='+ref:'')+(id?'#'+id:''))
  }
  // Scenes, citations and the reader's own decisions look different without touching the manuscript.
  for(const quote of box.querySelectorAll('blockquote')) quote.className=quote.querySelector('a')?'quote':'said'
  for(const lead of box.querySelectorAll('p>strong:first-child')){
    const p=lead.parentNode
    if(p.firstChild!==lead) continue
    const after=lead.nextSibling
    if(after?.nodeType===3 && (after.data.startsWith('\u3000') || lead.textContent.endsWith('.'))){
      p.className='step'
      after.data=after.data.replace(/^\u3000/,' ')
    }
  }
  for(const strong of box.querySelectorAll('p>strong')){
    if(!/[?？]$/.test(strong.textContent)) continue
    strong.className='ask'
    if(strong.parentNode.textContent.trim()===strong.textContent) strong.parentNode.className='question'
  }
  for(const p of box.querySelectorAll('p')){
    if(/^[“"][^“”"]+[”"]$/.test(p.textContent.trim())) p.className='line'
    else if(p.children.length===1 && p.firstElementChild.tagName==='EM' && p.textContent.trim()===p.firstElementChild.textContent) p.className='note'
  }
  for(const table of box.querySelectorAll('table')){
    const row=table.querySelector('tbody tr')
    if(row?.children.length===2 && [...table.querySelectorAll('td')].some(td=>/^\d\d:\d\d/.test(td.textContent))) table.className='screens'
    table.outerHTML='<div class="scroll" tabindex="0" role="region" aria-label="'+(english?'Table':'표')+'">'+table.outerHTML+'</div>'
  }
  const toc=[...box.querySelectorAll('h2,h3')].filter(h=>!h.closest('details') && (h.tagName==='H2'||key!=='worksheets'))
    .map(h=>'<a href="#'+h.id+'">'+plain(h.textContent)+'</a>').join('')
  for (const h of box.querySelectorAll('h2,h3,h4')){
    const a=box.ownerDocument.createElement('a')
    a.href='#'+h.id
    a.className='permalink'
    a.setAttribute('aria-label',(english?'Link to ':'이 대목 링크 · ')+h.textContent)
    h.append(a)
  }
  return {html:box.innerHTML,toc}
}
