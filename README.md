# 유기화학1

> 2026-12-23에 이사했어요. 앱은 https://haru-ochem.github.io/ 에서 열리고, 앞으로 고치는 곳은 `haru-ochem/haru-ochem.github.io` 저장소의 `main`이에요. 여기 `gh-pages`에는 공부 기록을 새 주소로 보내는 이사 페이지만 있으니 앱을 다시 올리지 마세요.

하루 20분씩 유기화학을 처음부터 배우는 앱이에요. https://uosmk.github.io/ochem/ 를 Chrome으로 열고 설정의 "앱으로 설치"를 누르면 폰에 설치돼요.

- 공부 기록은 폰 안(localStorage)에만 저장돼요. 주소를 공유해도 사람마다 기록이 따로예요. 로그인, 서버, 비밀번호, API 키가 없어요.
- 설치하면 인터넷 없이도 열려요.
- 원본 폴더에서 다시 만들기: `python3 build.py <원본 폴더> <글꼴.woff2> seed.json 내용 <버전>` 버전 숫자를 올려야 폰이 새 파일을 받아요.

## 파일 구성

| 어디 | 무엇 | 고쳐도 되나 |
| --- | --- | --- |
| 맨 위 폴더 | 폰에서 열리는 앱 | 네. 앱의 기준은 여기 하나예요 |
| `qb/1.js`~`46.js`, `qbn.js`, `ex.js` | 단계별 문제 3,740개와 개념마다 붙는 예제 296개 | 직접 고치지 말고 `tools/v9`로 다시 만들기 |
| `qxy.js` | 문제에 나오는 구조 1,189개의 그림 좌표(RDKit) | 직접 고치지 않기 |
| `lec/` | 강의 원고. `node lec/mk.mjs`가 `lec.js`로 바꿈 | 네. 설명, 낱말, 이름 퍼즐, 형식 전하 문제는 여기서 고치기 |
| `lec.js`, `db.js` | 만들어진 강의와 구조식 자료(이름은 OPSIN, 좌표는 RDKit) | 직접 고치지 않기 |
| `orgo-v7/` | 문제은행 원본 5,947개와 참고 자료 | 아니요. 원본 그대로 보관 |
| `tools/` | 원본을 검사해 `qb/`로 바꾸는 도구와, 뺀 문제와 이유(`dropped.json`) | 네. 안의 폴더 위치는 작업 컴퓨터 기준 |
| `tools/v9/` | 버전 9에서 문제를 하나씩 읽고 내린 판정(`dec.txt`)과 새로 쓴 문제 527개의 원고(`g/`). `gen.py` 다음에 `build9.py` | 네. 새 문제는 여기서 고치기 |

- 사이트는 `main`이 아니라 `gh-pages` 브랜치에서 열려요. `orgo-v7/README.md`의 설명과 달라요.
- `orgo-v7/orgo_learning_hub_app.html`은 참고용 시안이에요. 앱에는 쓰지 않아요.
- 되돌릴 곳: 버전 8은 커밋 `4297864`, 버전 7은 커밋 `9a81751`, 문제은행을 넣기 전 버전 6은 커밋 `0ffe115`예요.
- `lec/`, `tools/` 안의 폴더 위치는 작업 컴퓨터 기준이에요.

쓴 것: [SmilesDrawer](https://github.com/reymond-group/smilesDrawer)(MIT), [Pretendard](https://github.com/orioncactus/pretendard)(SIL OFL 1.1, 쓰는 글자만 추림)
