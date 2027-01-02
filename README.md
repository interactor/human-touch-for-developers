# Human Touch for Developers · 웹 교안

[한국어](https://interactor.github.io/human-touch-for-developers/) · [English](https://interactor.github.io/human-touch-for-developers/en/)

교안은 main의 Markdown에서 고친다. gh-pages의 docs는 정적 출력이다. GitHub Pages의 게시 원본은 gh-pages 브랜치의 /docs로 둔다. 이 브랜치의 소스를 main에 병합할 필요가 없다.

## 원고와 갱신

- 글을 열 때 assets/site.js가 해당 공개 원고 한 파일을 raw.githubusercontent.com에서 인증 정보 없이 읽고 게시본과 비교한다. 일반적인 본문 수정은 GitHub 캐시가 만료된 뒤 다시 방문하면 반영된다. 두 언어의 첫 화면도 각 장 제목을 원고에서 갱신한다. 선택 내용은 보내거나 저장하지 않는다.
- 변경이 있을 때만 live.mjs와 문서 색인을 불러온다. DOMPurify로 허용한 요소만 남기고 빌드와 같은 course.mjs로 다시 그린다. 읽는 도중 해설을 열었거나 본문에 초점이 있으면 다음 방문에 갱신한다. JavaScript가 꺼져 있거나 원고를 읽을 수 없으면 마지막 정적 판으로 읽는다.
- 새 파일, 장 경계 제목, 다른 파일에서 참조하는 절의 앵커, 장별 진행안이나 구성 변경은 course.mjs의 files와 breaks, build.mjs의 경로와 모임 안내, assets/site.js의 대응 대목을 함께 검토한다. 구조가 바뀌거나 정적 판을 갱신할 때는 아래 순서로 다시 만든다. 자동으로 main에 쓰거나 별도 작업을 예약하지 않는다.
- 영어판의 1장과 8장에는 한국어 별책에 해당하는 실습이 들어 있다. 공개 원고에 영어 짝이 없는 자료는 한국어로 표시하고 영어판 길잡이나 관련 실습으로 연결한다. 문헌과 인용은 원래 언어를 보존한다. 개인 학습 기록은 읽거나 배포하지 않는다.

## 재현

Node.js 22 이상과 npm으로 두 브랜치를 나란히 준비한다. main을 다른 곳에 두었다면 두 npm 명령에 같은 COURSE 경로를 지정한다.

```sh
git clone --branch main --single-branch https://github.com/interactor/human-touch-for-developers.git src
git clone --branch gh-pages --single-branch https://github.com/interactor/human-touch-for-developers.git site
cd site
npm ci
npm run build
npm test
mkdir -p ../preview
ln -s "$PWD/docs" ../preview/human-touch-for-developers
python3 -m http.server 8000 --bind 127.0.0.1 --directory ../preview
```

http://127.0.0.1:8000/human-touch-for-developers/ 에서 첫 수업과 해설을 연다. 로컬에서 실험 중인 원고와 main이 다르면 브라우저가 main을 가져오므로 로컬 정적 출력은 JavaScript를 끄거나 HTML 파일을 직접 검사한다. 변경한 소스와 docs를 검토한 다음 gh-pages에 커밋하고 일반 푸시하면 게시된다. 이 브랜치에는 교안 원본, 개인 기록, 별도 책 파일을 추가하지 않는다.

npm test는 원고별 본문과 생성 HTML의 글자 순서, 접힌 해설, 개별 장, 언어 전환, 내부 링크, 각주 복귀 위치와 정적 자산을 대조한다. 외부 출판사와 회원제 링크의 접근 권한은 검사하지 않는다.

## 디자인

[심벌과 이름 사용법](brand/) · [심벌과 글자 조합, 아이콘](verification/brand.png)

- 대표 이미지의 두 손을 화면 규칙으로 쓴다. 아이보리는 펼친 손바닥처럼 누군가 건넨 말과 자료를 담는다. 먹색 테두리는 누르거나 쓸 수 있는 곳이다. 노랑은 손이 닿는 곳, 곧 시작과 답장 단추, 독자에게 묻는 질문, 지금 고르거나 펼친 것에만 쓴다. 본문 링크는 먹색 밑줄이고 가리키면 노랗게 바뀐다.
- 대표 이미지와 큰 이름은 첫 화면에 한 번만 쓴다. 교안에서는 상단의 작은 심벌과 이름만 둔다. 고운돋움은 제목과 사람의 말, Pretendard는 본문이다. 첫 화면 이름은 로고와 같은 99 대 64 비례다.
- main의 README.md와 english.md에서 `<!-- github-header -->`와 `<!-- /github-header -->` 사이는 GitHub 전용 머리글이다. 웹에서는 course.mjs의 manuscript가 원래 한 줄 제목으로 바꾼다.
- course.mjs의 render가 원고의 생김새만 보고 표시를 붙인다. 출처 링크가 없는 인용은 장면, 있는 인용은 출처 인용이다. 굵은 글씨가 물음표로 끝나면 독자에게 묻는 질문이고, 굵은 말 뒤에 전각 빈칸이 오거나 마침표로 끝나면 실습 단계다. 시각으로 시작하는 두 칸 표는 나란히 놓은 두 화면이 된다. 원고에 웹 전용 표기를 넣지 않는다.
- 첫 화면의 문자는 첫 10분 원고에서 가져온다. 독자가 쓴 답장은 보내거나 저장하지 않는다.

## 출처

[원본 교안](https://github.com/interactor/human-touch-for-developers/tree/main)은 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)에 따라 웹용으로 재구성했다. 외부 인용의 권리는 각 저작권자에게 있다. Pretendard와 고운돋움은 SIL Open Font License 1.1을 따른다. [서체와 브라우저 라이브러리 고지](docs/assets/notices.txt)를 함께 배포한다.

## 화면 확인

2027-01-02 로컬 빌드를 Chromium 기반 ego-browser로 확인한 [한국어 데스크톱](verification/desktop.png) · [영어 데스크톱](verification/desktop-en.png) · [한국어 모바일](verification/mobile.png) · [영어 모바일](verification/mobile-en.png) · [한국어 교안](verification/reader.png) · [영어 교안](verification/reader-en.png) · [목차](verification/contents.png) · [이전 디자인과 비교](verification/before-after.png) · [화면 고르기](verification/choice.png). 캡처는 게시 폴더 밖에 둔다.
