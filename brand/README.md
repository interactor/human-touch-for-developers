# Human Touch for Developers

“오늘 마트 들러?” 한 줄에 어떻게 답하느냐에 따라 두 사람의 퇴근길이 달라진다. 같은 획을 반 바퀴 돌려 마주 놓았다. 두 획이 H를 이루고 그 사이로 길이 휜다. 첫 질문과 답장 말풍선의 끝도 서로 반대 방향으로 휜다.

![심벌과 이름, 이전과 현재의 머리글, 탭 아이콘과 한영 첫 화면](../verification/brand.png)

| 쓰는 곳 | 원본 | 사용 예 |
|---|---|---|
| 밝은 바탕 | [심벌](../assets/mark.svg) | 흰 바탕에 짙은 먹색 `#17211d` |
| 어두운 바탕 | [흰 심벌](reverse.svg) | 먹색 바탕에 흰색 `#fff` |
| 이름을 처음 소개하는 곳 | [심벌과 정식 이름](lockup.svg) | 고운돋움 글자를 윤곽선으로 담았다. 별도 글꼴이 필요 없다. |
| 브라우저 탭 | [자동 명암 전환](../assets/favicon.svg) · [16픽셀](../assets/favicon-16.png) · [32픽셀](../assets/favicon-32.png) | 16픽셀 PNG는 두 획의 끝을 한 단위씩 짧게 해 틈을 넓혔다. |

두 획 사이를 바탕색으로 비워 둔다. 단색 인쇄에는 두 획을 함께 검정으로 바꾼다. 노랑 `#ffd83d`은 독자가 답할 차례에 쓴다.

웹 상단에서는 고운돋움으로 쓴 Human Touch 옆에 36픽셀 심벌을 둔다. 좁은 화면에서는 30픽셀로 줄인다. 링크에 전체 이름을 한 번만 읽어 주도록 그림의 대체 텍스트는 비운다.

```html
<a href="/human-touch-for-developers/" class="brand" lang="en" aria-label="Human Touch for Developers">
  <img width="36" height="36" src="/human-touch-for-developers/assets/mark.svg" alt="">Human Touch
</a>
```

단독으로 쓸 때는 `alt="Human Touch for Developers"`를 넣는다. 심벌을 바꾸면 탭 아이콘과 흰색판, 이름 조합의 두 경로도 함께 고친다.

[교안과 서체 출처](../README.md#출처) · [고운돋움 이용 조건](../docs/assets/notices.txt)
