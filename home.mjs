import {link,root,plain,weeks,url} from './course.mjs'

export function home(e,pages){
  const t=(ko,en)=>e?en:ko
  const prefix=e?'en/':''
  const go=(k,label,hash)=>link(prefix+k,label,hash)
  const questions = e ? [
    ['Show the question','Who else is in the room?','The host saved a minute. A guest has just seen a question someone meant to ask in private. How could the author change the audience?'],
    ['Ask before showing it','Who gets to answer?','The host sees a prompt on the projector. Even the title gives away the subject. What could you ask without giving it away?'],
    ['Wait until I ask','How will I know it’s there?','The screen stays blank. A colleague has to raise a difficult subject all over again. Where might the host find a private reminder?']
  ]:[
    ['지난 질문을 바로 띄운다','오늘 회의에는 누가 와 있나요?','진행자는 질문을 찾는 시간을 아꼈습니다. 그런데 질문을 쓴 사람은 오늘 처음 온 손님에게도 그 말을 들려주고 싶었을까요? 공개할 사람을 다시 고를 수 있게 해 볼까요?'],
    ['띄워도 될지 먼저 묻는다','그 질문은 누구에게 보이나요?','빔프로젝터에 “지난번 인사 평가 질문을 열까요?”가 떴습니다. 허락을 구하는 문장에 벌써 내용이 담겼네요. 어디서, 어떤 말로 물으면 좋을까요?'],
    ['내가 찾을 때까지 기다린다','남겨 둔 질문이 있다는 걸 어떻게 알까요?','화면에는 아무것도 뜨지 않았습니다. 어렵게 말을 꺼냈던 동료는 오늘도 같은 이야기를 해야 합니다. 진행자만 알아볼 수 있는 신호를 어디에 둘까요?']
  ]
  return `<main id="main">
  <section class="hero">
   <h1 lang="en">Human Touch<br><span>for</span> Developers</h1>
   <img width="1254" height="1254" fetchpriority="high" src="${root}assets/touch.webp" alt="${t('판화로 그린 손끝과 붉은 픽셀 커서가 맞닿기 직전, 그 사이에서 작은 빛이 튄다.','A spark between an engraved fingertip and a red pixel cursor, just before they touch.')}">
   <div class="intro">
   <p>${t('우리는 오랫동안 컴퓨터를 이해하는 법을 배웠습니다.','We have spent years learning how computers work.')} <br>${t('그 컴퓨터를 쓰는 사람은 얼마나 이해하고 있을까요?','How well do we know the people using them?')}</p>
   <p>${t('AI와 함께 제품을 만드는 개발자가 무엇을 만들고 무엇을 덜어낼지, 12주 동안 판단력과 취향을 기릅니다.','A 12-week study for developers building products with AI. Practice the judgment and taste it takes to decide what to build and what to leave out.')}</p>
   <div class="actions"><a class="primary" href="${url(prefix+'start')}">${t('첫 수업 시작하기','Start the first lesson')}　→</a><a href="#course">${t('전체 커리큘럼 보기','See all 12 weeks')}</a></div>
   </div>
  </section>
  <section class="spread" id="try">
    <div><div class="folio">${t('10주차에서 가져온 장면','A scene from week 10')}</div><h2>${t('“지난번 것으로 드릴까요?”','“The usual?”')}</h2></div>
    <div>
     <p>${t('점심시간, 단골 식당에 줄이 길어요. 주인이 내게만 들리게 묻습니다. 메뉴판을 다시 볼 필요도 없고, 나를 기억해 줘서 기분이 좋습니다.','There’s a line at your favorite lunch counter. The cook leans in so only you can hear. You don’t have to scan the menu. It feels good to be remembered.')}</p>
     <p>${t('오후 회의에서 노트북을 프로젝터에 연결합니다. AI 비서도 지난번 일을 기억해요. 미뤄 둔 질문이 하나 있습니다. 오늘은 외부 손님도 와 있어요.','That afternoon you connect your laptop to a projector. Your AI assistant remembers, too. There’s a question left over from the last meeting. Today you have guests.')}</p>
     <h3>${t('비서가 어떻게 하면 좋을까요?','What should the assistant do?')}</h3>
     <div class="choices">${questions.map(([a,b,c],i)=>`<details name="scene"><summary>${a}</summary><div><h3>${b}</h3><p>${c}</p>
       ${go('week-10',t('10주차에서 내 화면 그려 보기 →','Sketch your screen in week 10 →'),t('#지난번-것으로-드릴까요','#the-usual'))}
       <button type="button" hidden>${t('다시 고르기','Choose again')}</button></div></details>`).join('')}</div>
    </div>
  </section>
  <section class="spread" id="course">
    <div><div class="folio">${t('12주 커리큘럼','The 12-week course')}</div><h2>${t('어떤 판단이 달라질까요?','What might you reconsider?')}</h2>
    <p>${t('매주 한 장면을 읽고, 사람이 한 일을 관찰합니다. 먼저 내 판단을 적고 작은 실험을 해 보세요. 동료와 서로의 근거를 비평하거나 다음 날 내 답을 반박합니다.','Read a scene. Observe what someone did. Write down your judgment and run a small experiment. Critique each other’s evidence or challenge your own answer the next day.')}</p>
    <p>${t('모임은 90분입니다. 준비와 적용까지 보통 한 주에 150–200분을 씁니다.','Meet for 90 minutes. Most weeks take 150–200 minutes including preparation and practice.')}</p>
    ${go('guide',t('준비물과 모임 진행안','Preparation and facilitation'),t('#진행자-시간표',''))}</div>
    <div class="list">${weeks.map((k,i)=>`<a href="${url(prefix+k)}"><span>${String(i+1).padStart(2,'0')}</span><strong data-week="${prefix+k}">${plain(pages[prefix+k].title)}</strong><span>→</span></a>`).join('')}</div>
  </section>
  <section class="spread" id="study"><div><div class="folio">${t('첫 10분','The first ten minutes')}</div><h2>${t('종이와 펜이면 됩니다.','Bring paper and a pen.')}</h2>
  <p>${t('설치도 계정도 필요 없습니다. 혼자라면 내일의 나에게, 함께라면 옆 사람에게 첫 답을 건네 보세요.','No installation or account needed. Give your first answer to a partner, or come back to it tomorrow on your own.')}</p>
  ${go('start',t('첫 답을 써 보기 →','Write your first reply →'))}</div>
  <div><h3>${t('혼자 쓰는 취향 노트','Your taste notebook')}</h3>
  <p>${t('“B가 친절하다.” 결제가 거절된 화면을 보고 이렇게 썼습니다. 어느 대목이 그랬나요? 첫 줄에 할 일이 나와서라면, 급한 사람은 카드 정보를 볼까요, 곧장 다시 시도할까요?','“B feels clearer.” You’re comparing two payment errors. If the first line suggests a next step, will a hurried reader check their card or tap Retry?')}</p>
  ${go('worksheets',t('취향 노트 양식','Weekly sheet'),t('#취향-노트',''))}　${go(t('worksheets','week-10'),t('비교할 장면','Compare the screens'),t('#첫-행동-실습','#keep-a-taste-note'))}
  <h3>${t('동료와 읽기','With a group')}</h3><p>${t('2–3명이 먼저 각자 답합니다. 진행자는 마지막에 말합니다. 내 답을 공개하기 어렵다면 가상의 답 한 줄을 함께 고쳐도 좋습니다.','Work in twos or threes. Write independently and let the host speak last. Edit a fictional reply together if you’d rather keep your own private.')}</p>
  ${go(t('together','guide'),t('모임 열기','Start a group'),t('#모임-열기',''))}　${go('guide',t('진행자 시간표','Session plan'),t('#진행자-시간표',''))}
  <h3>${t('답을 쓴 뒤에만, 선택형 AI 코치','Optional AI coach, after you write')}</h3>
  <p>${t('모의 회고에서 한 사람은 빠르게 남기려고 녹음을 골랐다가 전철에서 말하기가 꺼려져 질문 고정으로 바꿉니다. 코치는 묻습니다. “다음 회의 직전에 무엇부터 보게 될까요?”','In a practice conversation, a commuter picks voice notes for speed, then switches to pinning a question when speaking on the train feels awkward. The coach asks, “What will you look at first just before your next meeting?”')}</p>
  ${go(t('coach','worksheets'),t('기록 없이 코치 써 보기','Try the no-notes prompt'),t('','#coach'))}</div></section>
  <section class="spread end"><h2>${t('서문에서','From the preface')}</h2><div><blockquote>${t('오후에 떠올린 아이디어를 저녁에 직접 써 볼 수 있다면, 한참 뒤에나 할 줄 알았던 고민도 그날 저녁에 시작됩니다. 이대로 내보낼까. 한 번 더 고칠까. 애초에 이걸 만드는 게 맞았을까.','“Build an order button” becomes “Send the same order twice after the first reply goes missing. Expect one order and one receipt.”')}</blockquote>
  ${go('preface',t('서문 읽기','Read the preface'))}　${link('contribute',t('함께 고치기','Contribute (Korean)'))}　<a href="${'https://github.com/interactor/human-touch-for-developers'}">GitHub ↗</a></div></section>
  </main>`
}
