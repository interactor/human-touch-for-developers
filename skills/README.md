# Skill Set — 각자의 AI로 공부하기

이 저장소의 교안은 자료 묶음이 아니라 **스킬 세트**다. 각자 AI와 공부하는 세상에서, 교안이 전달해야 하는 것은 콘텐츠가 아니라 "무엇을, 어떤 절차로 공부하면 되는가"다. 각 스킬은 학습자의 AI에게 무엇을 가르치고 어떻게 가르칠지를 지시한다. 답을 먼저 주지 않고, 진단하고, 질문하고, 인출하게 하고, 증거 산출물이 있어야 다음으로 넘어간다.

## 사용법

1. 저장소를 클론한다.
2. 자기 AI에게 먼저 [tutor-protocol](tutor-protocol/SKILL.md)을 읽힌다. 모든 스킬이 상속하는 공통 튜터 절차다.
3. 아래 순서대로 한 번에 하나의 스킬을 연다. 대략 한 주에 하나가 적당하지만, 속도는 증거 게이트 통과가 정한다. 날짜가 아니라 산출물이 진도다.
4. [learner-state](../learner-state/README.md) 양식으로 진도·증거·복습 일정을 자기 AI가 유지하게 한다. 학습 상태는 학습자 소유이며, 기본값으로 공개 저장소에 커밋하지 않는다.
5. 사람과 모이는 세션에서는 지식 전달을 하지 않는다. 비평, 취향의 비교, 약속의 주체를 따지는 토론, 실제 결정처럼 AI가 대신할 수 없는 것만 한다.

AI에게 건네는 첫 문장은 이 정도면 된다.

> 이 저장소의 skills/tutor-protocol/SKILL.md를 읽고, 그 절차대로 나를 가르쳐줘. 답을 먼저 주지 말고, 진단 질문부터 하나씩 해줘.

## 스킬 순서와 주차 매핑

| 순서 | 스킬 | 대응 주차 | 증거 게이트 |
|---|---|---|---|
| 0 | [tutor-protocol](tutor-protocol/SKILL.md) | 전 주차 공통 | 세션 기록과 증거 로그가 쌓이는 상태 |
| 1 | [fast-thinking-slow-judgment](fast-thinking-slow-judgment/SKILL.md) | 1주 | 속은 기록, AI 답변 redline, 차별화 가설 초안 |
| 2 | [conceptual-models](conceptual-models/SKILL.md) | 2주 | 사용자 개념 모델 재구성, 화면 redline, 개선 결정 |
| 3 | [user-interviews](user-interviews/SKILL.md) | 3–4주 | 인터뷰 가이드, 인터뷰 스냅샷, 기회 목록 |
| 4 | [discovery-habits](discovery-habits/SKILL.md) | 5–6주, 8주 | 성과 정의문, 기회-솔루션 트리, 실험 카드와 결정 |
| 5 | [conversation-action](conversation-action/SKILL.md) | 2주 도입, 7주 집중, 8·10주 연결 | 약속 지도, breakdown 복구 기록 |
| 6 | [positioning](positioning/SKILL.md) | 9주 | 포지셔닝 캔버스, 채널·접점 가설 |
| 7 | [brand-judgment](brand-judgment/SKILL.md) | 10주 | 비교 기록, 비평 문장, 버린 대안과 결정 로그 |
| 8 | [capstone-evidence](capstone-evidence/SKILL.md) | 11–12주 | 캡스톤 발표 자료, 결정 로그, 30-60-90일 계획 |

주차별 상세는 [curriculum.md](../curriculum.md), 모듈 배경은 [modules.md](../modules.md), 산출물 양식은 [templates.md](../templates.md), 용어는 [glossary.md](../glossary.md), 읽을거리는 [reading-list.md](../reading-list.md)를 본다.

## 설계 원칙

- **절차가 콘텐츠다.** 스킬은 설명문을 싣지 않는다. 진단 → think first → 인출 연습 → 예제와 반례 → 실제 업무 연습 → 피드백 → 증거 산출물의 순서를 강제한다.
- **답을 주지 않는 AI.** 가드레일 없는 AI는 연습 성과를 올리고 실제 실력을 떨어뜨린다. 힌트 사다리(질문 → 반례 → 힌트 → 부분 예시 → 설명)를 거꾸로 타지 않는다.
- **거꾸로 설계.** 목표는 행동으로, 평가는 증거 산출물로, 학습은 그 사이를 메우는 절차로 설계했다. 게이트를 통과하지 못하면 다음 스킬을 열지 않는다.
- **간격과 교차.** 이전 스킬의 용어와 개념을 새 맥락에서 다시 꺼내는 복습을 각 스킬에 넣었다. 매끄럽게 느껴지는 공부가 아니라, 어렵게 꺼내는 공부가 남는다.
- **메타인지는 학습자 몫.** 계획과 점검을 AI가 전부 대신하면 자기조절이 자라지 않는다. 세션의 계획·점검·자기 평가는 학습자가 직접 말하고 적는다.

## 라이선스

[CC BY 4.0](../LICENSE.md). 출처만 밝히면 자유롭게 가져다 쓰고 고칠 수 있으며, 상업적 이용도 가능하다.
