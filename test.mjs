import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {parseHTML} from 'linkedom'
import {marked} from 'marked'
import {root,url,files,weeks,manuscript,split} from './course.mjs'
import {pages,sources} from './data.mjs'
import {preface} from './home.mjs'
const docs=new Map()
const manifest=JSON.parse(readFileSync('docs/assets/site.webmanifest'))
for(const purpose of ['any','maskable']){
  for(const size of [192,512]){
    const icon=manifest.icons.find(i=>i.purpose===purpose && i.sizes===size+'x'+size)
    const png=readFileSync('docs/assets/'+icon.src.split('?')[0])
    assert.equal(png.readUInt32BE(16),size)
    assert.equal(png.readUInt32BE(20),size)
  }
}
const read=f=>readFileSync('docs/'+f,'utf8')
const text=el=>el.textContent.replaceAll('**','').replace(/\s+/gu,'')
const book=html=>parseHTML('<html><body>'+html+'</body></html>').document.body
// Contrived story turns dropped on 2027-01-02, each checked only where that story is told.
// Match the old turn, never an everyday word. Milk, a receipt or a clock tower is fine in another scene.
const dropped=[
  // The shared grocery list, and every later page that leaned on it. A library trip with a sibling stays.
  [/^(en\/)?(start|preface|together|guide|picks|worksheets|modules|coach\/.*|journal|theatre|week-1|week-5|week-12)?$/,
    /마트|장보기|계란|치약|세탁소 문 닫기|장은 내가|grocer|toothpaste|\beggs?\b|shopping (?:list|screen)|make it to the cleaners|hit the cleaners/i],
  [/^(en\/)?week-3$/,/나 먼저 왔어\. 어디쯤|“Almost there,”/],
  [/^(en\/)?(start|preface)?$/,/오늘 마트 들러|나도 이제 나가|I’m heading out too/],
  [/^(theatre|week-1|worksheets|modules)$/,/지난주 휴지는 반대|우유를? 몇 팩|모임에 들고 갈|(?:또 ‘우유’가|‘우유’가 두 번)/],
  [/^en\/week-1$/,/Last week it was toilet paper|for the potluck|the milk was going to two places/],
  [/^(en\/)?week-2$/,/저번에 몇 팩|붙여 둔 영수증 사진|the milk carton a shake|receipt photo you saved/],
  [/^(en\/)?week-3$/,/아, 시계탑|내가 보낸 거였네|I sent you that one/],
  [/^(en\/)?week-5$/,/TV 마이크부터 껐|마이크가 꺼져 있습니다|mute the TV microphone|Microphone off\./],
  [/^(en\/)?week-6$/,/김밥 봉지를 치|봉지가 왜 남았|why that bag is still there/],
  [/^(meeting|(en\/)?week-8)$/,/길 안내를 맡은 사람을 바꿔|change who leads the walk/],
  [/^(journal|(en\/)?week-10)$/,/광고비를 받더라도|광고 수익이 생겨도|an advertiser offered to pay/],
  [/^(worksheets|(en\/)?week-1[12])$/,/‘투입’이라고|딱 두 글자가 보입니다|receipt says “Book deposited/]
]
let links=0,anchors=0,notes=0,folds=0,ext=new Set()
for(const key of ['','en/',...Object.keys(pages)]){
  const {document:d}=parseHTML(read(key+'/index.html'))
  docs.set(url(key),d)
  // Route names and old bookmarks can contain "week". Check only reader-facing copy.
  const copy=[d.title,d.body.textContent,d.querySelector('meta[name="description"]').getAttribute('content'),
    ...[...d.querySelectorAll('[aria-label]')].map(el=>el.getAttribute('aria-label'))].join(' ')
  assert.doesNotMatch(copy,/첫 장문|각장 번호|장의의|주차|12주|이번 주|수업을 위해 지|교안에서 만든 장면|가상 예시|창작 예시|\b(?:12|twelve)[ -]weeks?\b|\bweeks? \d+|each week|weekly (?:sheet|route)|fictional (?:day|example)|are fictional/i,key)
  for(const [where,story] of dropped) if(where.test(key)) assert.doesNotMatch(copy,story,key)
  const brand=d.querySelector('header .brand')
  assert.equal(brand.getAttribute('aria-label'),'Human Touch for Developers',key)
  assert.equal(brand.getAttribute('href'),url(key.startsWith('en/')?'en/':''),key)
  assert.equal(brand.querySelector('img').getAttribute('alt'),'',key)
  assert.deepEqual([...d.querySelectorAll('link[rel="icon"]')].map(el=>el.getAttribute('sizes')),['16x16 32x32 48x48','16x16','32x32','any'],key)
  const meta=property=>d.querySelector('meta[property="'+property+'"]').getAttribute('content')
  assert.equal(meta('og:url'),'https://interactor.github.io'+url(key))
  assert.equal(meta('og:title'),d.title)
  const image=new URL(meta('og:image'))
  assert.equal(image.origin+image.pathname,'https://interactor.github.io'+root+'assets/share.png')
  assert.equal(d.querySelector('meta[name="twitter:image"]').getAttribute('content'),image.href)
  assert(manifest.icons.every(icon=>icon.src.endsWith(image.search)))
  for(const el of d.querySelectorAll('link[rel="icon"],link[rel="manifest"],link[rel="apple-touch-icon"],.brand img,.touch')){
    assert(image.search && (el.getAttribute('href')||el.getAttribute('src')).endsWith(image.search),key)
  }
  assert.equal(d.querySelectorAll('img.touch[alt]:not([alt=""])').length,pages[key]?0:1,key)
  assert.equal(d.querySelectorAll('h1').length,1,key)
  assert.equal(d.querySelectorAll('.choices details[open]').length,0,key)
  const ids=[...d.querySelectorAll('[id]')].map(h=>h.id)
  assert.equal(new Set(ids).size,ids.length,key)
  if(!pages[key]){
    assert.equal(d.querySelectorAll('.choices details').length,3)
    // The reply box must ask exactly what the first lesson asks, and the preface must still say what we quote.
    const start=docs.get(url(key+'start'))||parseHTML(read(key+'start/index.html')).document
    assert.equal(d.querySelector('.thread .said').textContent,start.querySelector('article .said').textContent.trim())
    assert(d.querySelector('.reply').hasAttribute('hidden') && d.querySelector('.after').hasAttribute('hidden'))
    const story=key?'en/week-1/#chapter-1':'theatre/'
    assert.equal(d.querySelector('.after a').getAttribute('href'),url(key+'start'))
    const reveal=start.querySelector('article details')
    // The reason for asking and the head count stay folded until the reader has answered.
    const reason=key?/Jimin|book|three of you|for three|dinner plans/:/지민|예약|세 명|셋이|저녁을 먹기로/
    assert.match(reveal.textContent,reason)
    // Each likely reply has to lead somewhere before the story moves on.
    for(const reply of key?['“Nothing much”','“Why?”','“I have plans,”','“I’ll sit this one out.']:['“별거 없어”','“왜?”','“약속 있어”','“이번엔 쉴래.']) assert(reveal.textContent.includes(reply),reply)
    assert.match(start.querySelector('article a[href="'+root+story+'"]').parentNode.textContent,key?/a month later/:/한 달쯤/)
    const closed=start.querySelector('article').cloneNode(true)
    closed.querySelector('details').remove()
    assert.doesNotMatch(closed.textContent,reason)
    for(const copy of [d.querySelector('.thread').textContent,d.querySelector('.hero').textContent]) assert.doesNotMatch(copy,reason)
    const quote=preface[key?1:0]
    assert(Object.values(sources).some(source=>source.includes(quote)),quote)
    continue
  }
  const article=d.querySelector('article')
  if(key==='closing'||key==='en/closing'){
    const cue=key==='closing'?'잠깐만요':'Who did I just ask to wait'
    assert.equal(article.textContent.split(cue).length,2,key)
  }
  const toc=d.querySelector('.toc')
  assert.equal(toc.hasAttribute('hidden'),!toc.querySelector('a'),key)
  assert.equal(pages[key].md.split('<details>').length,pages[key].md.split('</details>').length,key)
  if(key==='theatre'||key==='en/week-1') assert(!article.querySelector('details details'),key)
  assert(!article.textContent.includes('**'),key)
  assert.equal(text(article),text(book(marked.parse(pages[key].md))),key)
  for (const details of article.querySelectorAll('details')){
    assert.equal(details.firstElementChild.tagName,'SUMMARY',key)
    assert(!details.hasAttribute('open'),key)
    folds++
  }
  assert.equal(article.querySelectorAll('details').length,pages[key].md.split('<details>').length-1,key)
  assert.equal(article.querySelectorAll('sup a').length,pages[key].md.split('<sup>').length-1,key)
}
for(const file of Object.keys(files)){
  const source=manuscript(file,sources[file]).replace(/^---\n[\s\S]*?\n---\n/,'')
  const contents=Object.values(pages).filter(p=>p.file===file).map(p=>text(docs.get(url(p.key)).querySelector('article'))).join('')
  assert.equal(contents,text(book(marked.parse(source))),file)
}
// The repository heading has an image and a legacy anchor, but no text heading.
for(const [file,title] of [['README.md','human-touch-for-developers'],['english.md','Human Touch for Developers']]){
  const plain=manuscript(file,sources[file])
  const banner=`<!-- github-header -->
<a name="human-touch-for-developers"></a>
<h1><picture><img src="banner.png" alt="Human Touch for Developers"></picture></h1>
<p align="center"><a href="README.md">한국어</a></p>
<!-- /github-header -->`
  assert.equal(plain.split('\n')[0],'# '+title,file)
  assert.deepEqual(split(file,plain.replace('# '+title,banner)),split(file,plain),file)
  const article=docs.get(url(files[file])).querySelector('article')
  assert.equal(article.querySelector('h1#human-touch-for-developers')?.textContent,title,file)
  assert.equal(article.querySelector('picture, img, p[align="center"]'),null,file)
}
function koreanStoryOrWeek(prefix,week){
  if(prefix && week==='week-1') return 'theatre'
  return (prefix?'':'en/')+week
}
for(const prefix of ['','en/'])for(const week of weeks){
  const d=docs.get(url(prefix+week))
  const n=week.slice(5)
  const chapter=prefix?'chapter-'+n:n+'장'
  const old=prefix?week:n+'주차'
  assert.equal(d.getElementById(old).parentElement.id,chapter)
  assert.equal(d.querySelector('.reading-head b').textContent,prefix?'Chapter '+n:chapter)
  assert(d.querySelector('.time a'))
  for(const a of d.querySelectorAll('.toc a')) assert(!d.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))).closest('details'),week)
  assert.equal(d.querySelector('.language').getAttribute('href'),url(koreanStoryOrWeek(prefix,week)))
  assert.equal(d.querySelector('[aria-current]').getAttribute('href'),url(prefix+week))
}
for(const [path,d] of docs){
  const next=d.querySelector('.pager a:last-child')
  if(next) assert.notEqual(next.getAttribute('href'),path)
  const menu=d.querySelector('.book')
  if(menu) assert(menu.querySelector('a[href="'+url((path.startsWith(root+'en/')?'en/':'')+'review')+'"]'),path)
  for(const el of d.querySelectorAll('[href],[src]')){
    const href=el.getAttribute('href')||el.getAttribute('src')
    if(/^https?:/.test(href)){ext.add(href);continue}
    const u=new URL(href,'https://example.org'+path)
    assert(u.pathname.startsWith(root),href)
    if(!u.pathname.endsWith('/')){
      assert(statSync('docs/'+u.pathname.slice(root.length)).size>0,href)
      if(el.tagName==='IMG')assert(el.hasAttribute('alt'))
      continue
    }
    const dest=docs.get(u.pathname)
    assert(dest,path+' '+href)
    links++
    if(u.hash){
      anchors++
      assert(dest.getElementById(decodeURIComponent(u.hash.slice(1))),path+' '+href)
    }
    if(el.closest('sup')){
      assert.equal(url(u.searchParams.get('from')),path)
      assert.equal(el.id,'cite-'+u.searchParams.get('ref'))
      notes++
    }
  }
}
for(const [,asset] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g)) assert(statSync('docs/assets/'+asset).size>1000)
// The unanswered group chat. Jimin's line is in plain sight, what happened at the restaurant is not.
for(const [key,floor,read,after] of [
  ['theatre','2층',/읽음/,/계단|시키고 있었지|물을 따라/],
  ['en/week-1','second floor',/Read/,/stairs|We were ordering|first floor/]
]){
  const article=docs.get(url(key)).querySelector('article')
  const [evening,compared]=article.querySelectorAll('details')
  const before=article.textContent.split(evening.textContent)[0]
  assert(article.querySelector('.said').textContent.includes(floor),key)
  assert.doesNotMatch(before,after,key)
  assert.match(evening.textContent,after,key)
  // Each screen must cost something: one hides who has read it, the other pushes the floor off the top.
  const rows=[...evening.querySelectorAll('.screens tbody tr')].map(tr=>[...tr.children].map(td=>td.textContent))
  assert.equal(rows.length,3,key)
  const [plain,status]=[0,1].map(i=>rows.map(row=>row[i]).join(' '))
  assert(plain.includes(floor) && !read.test(plain),key)
  assert(!status.includes(floor) && read.test(status),key)
  for(const idea of ['System 1','novel, not familiar information']) assert(compared.textContent.includes(idea),key)
}
console.log({pages:docs.size,chapters:24,links,anchors,notes,folds,external:ext.size})
for(const [key,{md}] of Object.entries(pages)){
  const d=docs.get(url(key))
  for(const [,id] of md.matchAll(/<a name="([^"]+)"><\/a>/g)){
    assert(d.getElementById(id),key+'#'+id)
  }
}
