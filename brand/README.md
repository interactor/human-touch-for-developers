# Human Touch for Developers

![대표 이미지와 로고 조합, 반전과 작은 탭](../verification/brand.png)

노란 검지 끝이 아이보리 손바닥 안으로 살짝 들어온다. 두 손의 기울기와 닿는 자리를 유지한다. 손목이나 아래 그림자를 자르지 않는다.

## 어떤 파일을 쓰나요?

| 용도 | 파일 | 권장 최소 너비 |
|---|---|---|
| 처음 이름을 소개할 때 | `horizontal` 가로 조합 | 220px |
| 표지, 정사각형 공간 | `vertical` 세로 조합 | 168px |
| 글자만 쓸 때 | `wordmark` 정식 이름 | 168px |
| 이름을 이미 보여 준 화면 | `header` 축약형 | 124px |
| 독립 심벌 | `symbol` | 30px |
| 탭 | `../assets/favicon` 전용 도형 | 16px |

`svg/`에는 별도 글꼴 없이 편집할 수 있는 윤곽선이 있다. 밝은 바탕에 `-color`, 한 가지 잉크로 인쇄할 때 `-mono`, 어두운 바탕에 `-reverse`를 쓴다. 글자만 쓰는 컬러판과 단색판은 모두 먹색이다.

로고 둘레에 심벌 너비의 ¼ 이상을 비운다. 글자만 쓸 때는 대문자 H 높이의 절반을 비운다. 반전판의 손 안쪽은 투명하므로 단순한 어두운 배경에 올린다. 축약형 링크는 접근성 이름을 Human Touch for Developers로 둔다. 이미지 옆에 이름이 있으면 이미지의 대체 텍스트는 비운다.

## 색과 글자

- 노랑 `#FFD83D`은 다가가는 손과 독자가 직접 답하는 곳에 쓴다. 노랑 위의 글자는 먹색으로 쓴다.
- 아이보리 `#FFF1DC`는 손바닥, 먹색 `#17211D`은 윤곽과 글자, 흰색 `#FFFFFF`은 배경과 반전 선에 쓴다.
- 고운돋움(Gowun Dodum) Regular의 글자 간격을 조정했다. Human Touch와 for Developers 두 줄은 99 대 64의 크기 비례를 쓴다. 웹 본문은 Pretendard다.
- 두 서체는 SIL Open Font License 1.1에 따라 사용할 수 있다. 로고 윤곽 사용에는 폰트 설치가 필요 없다. 편집용 서체는 [고운돋움](https://github.com/yangheeryu/Gowun-Dodum)과 [Pretendard](https://github.com/orioncactus/pretendard)에서 받는다. 글꼴 파일을 다시 배포할 때 저작권·라이선스 고지를 함께 두고 예약 글꼴 이름 조건을 지킨다. 서체 파일은 이 세트에 포함하지 않았다.
- [교안](https://github.com/interactor/human-touch-for-developers)은 interactor와 기여자의 CC BY 4.0 자료다. 외부 인용은 제외된다. 이 안내는 브랜드와 대표 이미지에 대한 별도 상표권이나 제삼자의 사용 허락을 부여하지 않는다.

## 아이콘과 웹

- 밝은 탭은 `favicon-light`, 어두운 탭은 `favicon-dark`를 쓴다. `favicon.svg`는 시스템 명암에 따라 바탕이 바뀐다. 16·32px PNG와 16·32·48px ICO는 고정 배경을 쓴다. 작은 크기에서는 손 안쪽 주름을 생략하고 접점을 넓혔다.
- Apple 홈 화면은 180px, 일반 앱은 192·512px를 쓴다. 기기가 모양을 자를 때는 `maskable` 파일을 쓴다. 정사각형 중심에서 너비의 40%를 반지름으로 하는 원 안에 손을 두었다. 배경은 불투명하고 모서리를 미리 깎지 않는다.
- [대표 이미지](../assets/touch.webp)는 1080px, [공유 카드](../assets/share.png)는 1200×630px이다. 웹 상단은 [심벌](../assets/mark.svg) 옆에 실제 글자로 Human Touch를 표시한다.
- 게시용 파일은 `assets/`에서 고친다. 빌드가 `docs/assets/`에 복사하고 매니페스트와 버전이 붙은 링크를 만든다. [웹판 고지](../docs/assets/notices.txt)를 함께 배포한다.
