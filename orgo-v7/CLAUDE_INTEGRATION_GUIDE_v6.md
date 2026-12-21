# 유기화학 1·2 마스터 문제은행 v6.0.0 (100회 무왜곡 개선 완료) — 클로드 & 앱 연동 가이드

- **버전**: `6.0.0-R100` (100회 반복 감사·개선 완료 · 정답 변조 0건 · CI 오류 0건)
- **총 문항 수**: **5,947문항** (`langCount: 1`, 한·영 1쌍 = 1문항)
- **구성**: 15개 단원(Part 01~15) · 65개 모듈 · 맥머리 10판 전 306개 소단원 100% 커버
- **신규 학습 자산**: 8종 레퍼런스 카드(`R01–R08`, 실전예제 16개 + 암기팁 + 연동 문항 ID), `part_mastery_guides.json`(15개 단원 마스터 가이드), 7종 역인덱스(`by_keyterm` 포함), 전 문항 `studyTip`·`examYield`·`keyTerms[]`(160+ 용어)

## 빠른 연동 코드
```js
import OrgoDBLoader from './db/orgoLoader.js';
const loader = new OrgoDBLoader({ baseUrl: '/db' });
await loader.init();
const part1 = await loader.loadPart(1);
const guides = await loader.loadPartMasteryGuides();
const sn2Ids = await loader.loadQuestionIdsByKeyTerm('sn2');
const examples = await loader.getWorkedExamples('ref:pka-master-table');
```
