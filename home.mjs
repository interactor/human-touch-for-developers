import {link,root,plain,weeks,url} from './course.mjs'

export const preface=['점심 먹다 떠올린 기능을 저녁에 벌써 써 봅니다. 그러자 고민이 시작됩니다. 이대로 내보낼까? 한 번 더 고칠까? 애초에 이걸 만드는 게 맞았을까?',
  'You have an idea over lunch. By dinner you’ve got a working version. Ship it? Give it another pass? Should you be building it at all?']

export function home(e,pages,revision){
  const t=(ko,en)=>e?en:ko
  const prefix=e?'en/':''
  const go=(k,label,hash)=>link(prefix+k,label,hash)
  const questions = e ? [
    ['Show the question','Who else is in the room?','The host found it quickly. Did the person who wrote it want today’s client to see it too? How could they choose who sees it?'],
    ['Ask before showing it','Who sees that prompt?','“Open the performance review question?” appears on the wall. The prompt itself gives away the subject. Where could the assistant ask in private?'],
    ['Wait until I ask','How will I know it’s there?','The screen stays blank. The colleague who raised a difficult subject last time puts up a hand again. Where might the host find a private reminder?']
  ]:[
    ['지난 질문을 바로 띄운다','오늘 회의에는 누가 와 있나요?','진행자는 질문을 찾는 시간을 아꼈습니다. 그런데 질문을 쓴 사람은 오늘 처음 온 고객에게도 그 말을 들려주고 싶었을까요? 공개할 사람을 다시 고를 수 있게 해 볼까요?'],
    ['띄워도 될지 먼저 묻는다','그 확인 창은 누구 눈에 보이나요?','회의실 벽에 “지난번 인사 평가 질문을 열까요?”가 떴습니다. 허락을 구하는 문장에 벌써 내용이 담겼네요. 어디서, 어떤 말로 물으면 좋을까요?'],
    ['내가 찾을 때까지 기다린다','남겨 둔 질문이 있다는 걸 어떻게 알까요?','화면에는 아무것도 뜨지 않았습니다. 지난번에 어렵게 말을 꺼낸 동료가 또 손을 듭니다. 진행자만 알아볼 수 있는 신호를 어디에 둘까요?']
  ]
  // The opening scene comes from the manuscript, so the home page and the first lesson ask the same thing.
  const lesson=pages[prefix+'start'].md.split(/\n{2,}/)
  const at=lesson.findIndex(p=>p.startsWith('> '))
  if(at<1) throw Error('Missing opening text in '+prefix+'start')
  const study=(title,text,links)=>`<div><h3>${title}</h3><p>${text}</p><p class="links">${links.join('')}</p></div>`
  return `<main id="main" class="home">
  <section class="hero">
   <h1 lang="en">Human Touch <span>for Developers</span></h1>
   <img class="touch" width="1080" height="1080" fetchpriority="high" src="${root}assets/touch.webp?v=${revision}" alt="${t('노란 손의 검지가 펼친 손바닥에 살짝 닿습니다.','A yellow fingertip gently touches an open palm.')}">
   <div class="intro">
   <p class="opening"><span>${t('우리는 오랫동안 컴퓨터를 이해하는 법을 배웠습니다.','We have spent years learning how computers work.')}</span> <span>${t('그 컴퓨터를 쓰는 사람은 얼마나 이해하고 있을까요?','How well do we know the people using them?')}</span></p>
   <p>${t('친구에게 보낼 답장 한 줄에서 시작해, 셋이 쓰는 단톡방의 첫 화면을 정해 봅니다.','Start with a text to a friend. Then decide what a group chat for three should show first.')}</p>
   <div class="actions"><a class="primary" href="${url(prefix+'start')}">${t('첫 수업 시작하기','Start the first lesson')}</a><a href="#course">${t('목차 보기','Browse chapters')}</a></div>
   </div>
  </section>
  <section class="thread">
    <p>${plain(lesson[at-1])}</p>
    <blockquote class="said">${plain(lesson[at].slice(2))}</blockquote>
    <form class="reply" autocomplete="off" hidden><textarea spellcheck="false" rows="2" maxlength="120" aria-label="${t('유진에게 보낼 답장','Your reply to Yujin')}" placeholder="${t('뭐라고 답할까요?','What would you say?')}"></textarea><button>${t('답장 쓰기','Write reply')}</button></form>
    <div class="after" tabindex="-1" hidden><p><strong>${t('유진은 왜 물었을까요?','Why might Yujin be asking?')}</strong> ${t('답장은 저장되지 않습니다. 방금 쓴 말 그대로 이어 가세요.','Your reply isn’t saved. Keep what you wrote in mind.')}</p>${go('start',t('유진의 다음 메시지 읽기 →','Read Yujin’s next text →'))}</div>
  </section>
  <section class="spread band" id="course">
    <div><h2>${t('어떤 판단이 달라질까요?','What might you reconsider?')}</h2>
    <p>${t('결제를 눌렀는데 화면이 멈췄습니다. 한 번 더 누를까요? 카페 직원은 무슨 말로 손님을 안심시킬 수 있을까요? 내 답을 먼저 골라 보고, 혼자 또는 동료와 종이에 화면을 그려 시험합니다.','You tap Pay and the app freezes. Tap again? What could the barista tell you for sure? Pick your answer and try the screen on paper, alone or with a friend.')}</p>
    <p>${t('어디서 멈췄는지 기억나지 않으면 마지막으로 고른 답부터 찾아보세요.','Lost your place? Find the last choice you made and pick up there.')}</p>
    ${go('guide',t('준비물과 모임 진행안','Preparation and facilitation'),t('#진행자-시간표',''))}</div>
    <div class="list">${weeks.map((k,i)=>`<a href="${url(prefix+k)}"><span>${i+1}</span><strong data-week="${prefix+k}">${plain(pages[prefix+k].title)}</strong></a>`).join('')}</div>
  </section>
  <section class="scene spread" id="try">
    <div><h2 class="said">${t('“늘 드시던 걸로요?”','“The usual?”')}</h2>
    <p class="folio">${t('10장','Chapter 10')}</p>
     <p>${t('새로 들어온 팀원과 단골 국숫집에서 줄을 섰습니다. 내 차례가 되자 사장님이 묻습니다. “네” 한마디로 주문이 끝났습니다. 팀원은 그제야 메뉴판을 올려다봅니다.','You’re in line at your regular noodle place with someone who joined the team this week. The owner asks, you say “Please,” and that’s your whole order. Your teammate is only now looking up at the menu.')}</p>
     <p>${t('오후 회의를 진행하려고 노트북을 프로젝터에 연결합니다. AI 비서가 지난번에 미뤄 둔 질문을 찾았습니다. 오늘 처음 온 고객사 분도 화면을 보고 있습니다.','That afternoon you plug in the projector to lead a meeting. Your assistant finds a question you put off last time. A client who’s here for the first time is watching the screen.')}</p>
    </div>
    <div>
     <h3>${t('비서가 어떻게 하면 좋을까요?','What should the assistant do?')}</h3>
     <div class="choices">${questions.map(([a,b,c],i)=>`<details name="scene"><summary>${a}</summary><div><h3>${b}</h3><p>${c}</p>
       ${go('week-10',t('10장에서 내 화면 그려 보기 →','Sketch your screen in Chapter 10 →'),t('#지난번-것으로-드릴까요','#the-usual'))}
       <button type="button" hidden>${t('다시 고르기','Choose again')}</button></div></details>`).join('')}</div>
    </div>
  </section>
  <section id="study">
   <div class="lead"><h2>${t('종이와 펜이면 됩니다.','Bring paper and a pen.')}</h2>
   <p>${t('설치도 계정도 필요 없습니다. 혼자라면 잠시 뒤의 나에게, 함께라면 옆 사람에게 첫 답을 건네 보세요.','No installation or account needed. Give your first answer to a partner, or come back to it on your own.')}</p></div>
   <div class="ways">
   ${study(t('혼자 쓰는 취향 노트','Your taste notebook'),
     t('“B가 친절하다.” 결제가 거절된 화면을 보고 이렇게 썼습니다. 어느 대목이 그랬나요? 첫 줄에 할 일이 나와서라면, 급한 사람은 카드 정보를 볼까요, 곧장 다시 시도할까요?','“B feels clearer.” You’re comparing two payment errors. If the first line suggests a next step, will a hurried reader check their card or tap Retry?'),
     [go('worksheets',t('취향 노트 양식','Worksheet'),t('#취향-노트','')),go(t('worksheets','week-10'),t('비교할 장면','Compare the screens'),t('#첫-행동-실습','#keep-a-taste-note'))])}
   ${study(t('동료와 읽기','With a group'),
     t('2–3명이 먼저 각자 답합니다. 진행자는 마지막에 말합니다. 내 답을 공개하기 어렵다면 교안 속 답장을 함께 고쳐도 좋습니다.','Work in twos or threes. Write independently and let the host speak last. Edit a reply from the book together if you’d rather keep your own private.'),
     [go(t('together','guide'),t('모임 열기','Start a group'),t('#모임-열기','#start-a-group')),go('guide',t('진행자 시간표','Session plan'),t('#진행자-시간표','#session-plan'))])}
   ${study(t('답을 쓴 뒤에만, 선택형 AI 코치','Optional AI coach, after you write'),
     t('한 사람은 빠르게 남기려고 녹음을 골랐다가 사람 많은 지하철에서 말하기가 꺼려져 질문 고정으로 바꿉니다. 코치는 묻습니다. “다음 회의 직전에 무엇부터 보게 될까요?”','A commuter picks voice notes for speed, then switches to pinning a question when talking on a packed train feels awkward. The coach asks, “What will you look at first just before your next meeting?”'),
     [go(t('coach','worksheets'),t('기록 없이 코치 써 보기','Try the no-notes prompt'),t('','#coach'))])}
   </div>
  </section>
  <section class="end"><blockquote>${t(...preface)}</blockquote>
   <p class="links">${go('preface',t('서문 읽기','Read the preface'))}${link('contribute',t('함께 고치기','Contribute (Korean)'))}</p></section>
  </main>`
}
