import {build} from 'esbuild'
import {readdirSync,mkdirSync,writeFileSync,copyFileSync,cpSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {root,plain,git,weeks,local,en,link,url} from './course.mjs'
import {pages,sources,index} from './data.mjs'
import {home} from './home.mjs'

const hash=file=>createHash('sha256').update(sources[file]).digest('hex')
const names={start:'첫 10분',theatre:'1장 장보기 이야기',meeting:'8장 회의 초대',review:'발표와 평가',closing:'마지막 장',guide:'진행자 시간표',preface:'서문'}
const pathKo=['preface','start','theatre',...weeks,'review','closing']
const pathEn=['preface','start',...weeks,'review','closing'].map(k=>'en/'+k)
const pairs={
  'theatre':'en/week-1','en/week-1':'theatre','meeting':'en/week-8','together':'en/guide',
  'en/picks':'worksheets/#무엇을-남길-것인가','en/paper':'worksheets/#판단-연습과-채점',
  'coach':'en/worksheets','journal':'en/worksheets','notes':'en/worksheets',
  'modules':'en/guide','check':'en/week-8/#i-asked-you-to-find-it'
}
function other(key){
  const opposite=en(key)?local(key):'en/'+key
  const target=pairs[key] || (pages[opposite]?opposite:en(key)?'':'en/')
  return target.includes('#')?root+target:url(target)
}
function make(key,page){
  const e=en(key), t=(ko,eng)=>e?eng:ko, prefix=e?'en/':''
  const go=(k,label,hash)=>link(prefix+k,label,hash)
  const lang=t('ko','en')
  const file=page?.file||t('curriculum.md','english.md')
  const book=t('목차','Course'),toc=t('이 글의 목차','On this page')
  const brand='Human Touch for Developers'
  const title=page?plain(local(key)==='preface'?t(names.preface,'Preface'):page.title)+' · '+brand:brand
  const publicURL='https://interactor.github.io'
  const share=publicURL+root+'assets/share.png?v='+revision
  const imageAlt=t('Human Touch for Developers — 노란 검지가 펼친 손바닥에 닿는 모습','Human Touch for Developers — a yellow fingertip touching an open palm')
  const n=page?.week || ({theatre:1,meeting:8}[key])
  const menu=weeks.map((k,i)=>`<a href="${url(prefix+k)}" ${n===i+1?'aria-current="page"':''}><span>${String(i+1).padStart(2,'0')}</span> <span data-week="${prefix+k}">${plain(pages[prefix+k].title)}</span></a>`).join('')
  const path=e?pathEn:pathKo
  const pos=path.indexOf(key)
  const prev=key==='meeting'?'week-7':path[pos-1]
  const next=key==='meeting'?'week-8':local(key)==='guide'?prefix+'start':
    key.startsWith('coach/')?'coach':pos<0?prefix+'guide':path[pos+1]
  const label=k=>key==='meeting' && k==='week-8'?'8장 실습 마무리':weeks.includes(local(k))?t(local(k).slice(5)+'장','Chapter '+local(k).slice(5)):local(k)==='preface'?t(names.preface,'Preface'):names[k]||pages[k]?.title
  const time=n?'<div class="time">'+go('guide',t('모임 진행 예시','Sample session'),t('#진행자-시간표','#session-plan'))+'</div>':''
  const tools=[go('guide',t('장별 안내','Study guide')),go('worksheets',t('워크시트','Worksheet')),
    e?go('picks','Feature choices'):link('worksheets','취향 노트','#취향-노트'),
    link('sources',t('참고 문헌','Sources (한국어)')),link('glossary',t('용어집','Glossary (한국어)')),
    e?go('paper','Paper lesson'):link('modules','모듈'),e?go('worksheets','AI coach','#coach'):link('coach','AI 코치')]
  const step=(k,cls)=>`<a class="${cls}" href="${url(k)}"><span>${cls==='prev'?'← ':''}${plain(label(k))}${cls==='next'?' →':''}</span>${(weeks.includes(local(k)) || k==='theatre') && key!=='meeting'?`<strong data-week="${k}">${plain(pages[k].title)}</strong>`:''}</a>`
  const reader=page && `<main class="reader" id="main">
    <aside>
      <details class="book"><summary>${t("목차와 학습 자료","Chapters and resources")}</summary>
      <nav aria-label="${book}">${go('start',t('첫 10분','First ten minutes'))}${menu}${go('review',t('발표와 평가','Final review'))}${go('closing',t('마지막 장','Closing chapter'))}</nav>
      <nav class="tools" aria-label="${t('공부 자료','Resources')}">${tools.join('')}</nav></details>
      <details class="toc" ${page.toc?'':'hidden'}><summary>${toc}</summary><nav aria-label="${toc}">${page.toc}</nav></details>
    </aside>
    <div class="paper">
      ${n?'<div class="reading-head"><b>'+t(n+'장','Chapter '+n)+'</b>'+time+'</div>':''}
      <article>${page.html}</article>
      <nav class="pager" aria-label="${t('이전과 다음','Previous and next')}">
        ${prev?step(prev,'prev'):`<a class="prev" href="${url(prefix)}"><span>← ${t('첫 화면','Home')}</span></a>`}
        ${next?step(next,'next'):`<a class="next" href="${url(prefix)}#course"><span>${t('전체 커리큘럼','All chapters')} →</span></a>`}
      </nav>
    </div>
  </main>`
  const doc=`<!doctype html><html lang="${lang}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'self' https://raw.githubusercontent.com; object-src 'none'; base-uri 'none'; form-action 'none'">
  <title>${title}</title><meta name="description" content="${t('AI와 제품을 만드는 개발자를 위한 오픈소스 스터디. 사용자 관찰부터 제품 설계, 브랜딩까지 직접 해 보며 판단력과 취향을 기릅니다.','An open course in judgment and taste for developers building products with AI.')}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:url" content="${publicURL+url(key)}">
  <meta property="og:image" content="${share}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${imageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${share}">
  <meta name="twitter:image:alt" content="${imageAlt}">
  <link rel="manifest" href="${root}assets/site.webmanifest?v=${revision}">
  <link rel="apple-touch-icon" sizes="180x180" href="${root}assets/apple-touch-icon.png?v=${revision}">
  <link rel="icon" type="image/x-icon" sizes="16x16 32x32 48x48" href="${root}assets/favicon.ico?v=${revision}">
  <link rel="alternate" hreflang="${t('en','ko')}" href="${other(key)}">
  <link rel="icon" type="image/png" sizes="16x16" href="${root}assets/favicon-16.png?v=${revision}">
  <link rel="icon" type="image/png" sizes="32x32" href="${root}assets/favicon-32.png?v=${revision}">
  <link rel="icon" type="image/svg+xml" sizes="any" href="${root}assets/favicon.svg?v=${revision}">
  <link rel="stylesheet" href="${root}assets/site.css?v=${revision}">
  <script type="module" src="${root}assets/site.js?v=${revision}"></script></head>
  <body data-key="${key}" data-file="${file}" data-digest="${hash(file)}">
  <a class="skip" href="#main">${t('본문으로 건너뛰기','Skip to content')}</a>
  <header><a class="brand" href="${url(prefix)}" lang="en" aria-label="${brand}"><img width="36" height="36" alt="" src="${root}assets/mark.svg?v=${revision}">Human Touch</a>
  <nav>${go('',book,'#course')}${go('',t('공부 방법','How to study'),'#study')}<a class="language" href="${other(key)}" lang="${t('en','ko')}">${t('English','한국어')}</a></nav></header>
  ${reader||home(e,pages,revision)}
  <footer><nav aria-label="${t('학습 자료','Study resources')}">${go('start',t('첫 10분','First ten minutes'))}${tools.join('')}</nav><div class="colophon"><a href="${git}" lang="en">${brand} ↗</a><div>${page?'<a href="'+git+'/blob/main/'+file+'">'+t('원고','Source')+'</a> · ':''}${link('license','CC BY 4.0')} · ${t('외부 인용 제외','Quotations excluded')} · <a href="${root}assets/notices.txt">${t('서체와 제작 정보','Credits')}</a></div></div></footer>
  </body></html>`
  const dir='docs/'+key
  mkdirSync(dir,{recursive:true})
  writeFileSync(dir+'/index.html',doc)
}

mkdirSync('docs/assets',{recursive:true})
cpSync('assets','docs/assets',{recursive:true})
const license=name=>readFileSync('node_modules/'+name+'/LICENSE','utf8')
const notices=['Human Touch for Developers — Web edition. Original course by interactor and contributors, adapted for the web. https://github.com/interactor/human-touch-for-developers · https://creativecommons.org/licenses/by/4.0/ · Third-party quotations excluded.','Pretendard',readFileSync('assets/pretendard-license.txt','utf8')]
copyFileSync('node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2','docs/assets/body.woff2')
for(const script of ['korean','latin'])
  copyFileSync('node_modules/@fontsource/gowun-dodum/files/gowun-dodum-'+script+'-400-normal.woff2','docs/assets/gowun-'+script+'.woff2')
notices.push('Gowun Dodum',license('@fontsource/gowun-dodum'))
for(const pkg of ['marked','github-slugger','dompurify']) notices.push(pkg,license(pkg))
writeFileSync('docs/assets/notices.txt',notices.join('\n\n'))
writeFileSync('docs/assets/index.json',JSON.stringify(index))
writeFileSync('docs/.nojekyll','')
await build({entryPoints:['live.mjs'],bundle:true,format:'esm',minify:true,outfile:'docs/assets/live.js'})
// Version the icons inside the manifest as well as the links in the HTML.
const digest=createHash('sha256')
for(const name of readdirSync('docs/assets').sort()){
  if(name!=='site.webmanifest') digest.update(name).update(readFileSync('docs/assets/'+name))
}
const revision=digest.digest('hex').slice(0,12)
const icons=['app','maskable'].flatMap(name=>[192,512].map(size=>({
  src:`${name}-${size}.png?v=${revision}`,sizes:`${size}x${size}`,type:'image/png',purpose:name==='app'?'any':'maskable'
})))
writeFileSync('docs/assets/site.webmanifest',JSON.stringify({
  name:'Human Touch for Developers',short_name:'Human Touch',start_url:'../',scope:'../',display:'browser',icons
},null,2)+'\n')
make('')
make('en/')
for (const [key,page] of Object.entries(pages)) make(key,page)
console.log('Built',Object.keys(pages).length+2,'pages from',Object.keys(sources).length,'files')
