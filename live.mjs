import DOMPurify from 'dompurify'
import {chapters,render} from './course.mjs'

// Only course prose and basic Markdown structures may enter the live document.
const clean=html=>DOMPurify.sanitize(html,{
  ALLOWED_TAGS:'h1 h2 h3 h4 h5 h6 p b strong em i sup sub del blockquote ul ol li br hr table thead tbody tr th td a details summary kbd pre code'.split(' '),
  ALLOWED_ATTR:['href','start','align'],
  ALLOW_DATA_ATTR:false
})

export async function refresh(source,key,file){
  const index=await (await fetch(new URL('index.json'+new URL(import.meta.url).search,import.meta.url))).json()
  const parts=chapters(document,file,source,index,clean)
  const page=parts.find(p=>p.key===key)
  if(page){
    const {html,toc}=render(page,index)
    const article=document.querySelector('article')
    if(article.querySelector('details[open]') || article.contains(document.activeElement)) return
    article.innerHTML=html
    const menu=document.querySelector('.toc')
    menu.hidden=!toc
    menu.querySelector('nav').innerHTML=toc
    if(!key.endsWith('preface')) document.title=page.title+' · Human Touch for Developers'
  }
  for (const a of document.querySelectorAll('[data-week]')){
    const week=parts.find(p=>p.key===a.dataset.week)
    if(week) a.textContent=week.title
  }
}
