# VALIDATION RULES — 판본 재현 검증 기준

## 1. 구조 검증 (Structural)
- [ ] 페이지 수 정확히 2쪽 (`PAGE_055`, `PAGE_056`)
- [ ] 55쪽 문항 수 4개(`207–210`) + 개념 박스 1개(`유형 042`)
- [ ] 56쪽 문항 수 5개(`211–215`) + 개념 박스 1개(`유형 043`)
- [ ] 대표 문제 배지 위치 일치 (`209`, `214`)

## 2. 디자인 검증 (Visual & Token)
- [ ] A4 (`210 × 297 mm`) 비율 및 2단 세로 구분선 유지
- [ ] 실측 컬러 토큰(`#85C666`, `#58857F`, `#909380`, `#BA5D73`, `#F0896B`, `#BFDBFC`) 적용
- [ ] 텍스트 넘침(overflow) 0건, 답안 괄호 우측 정렬 유지

## 3. JSON 무결성 검증 (Schema)
- [ ] `original_textbook_master.json` ↔ `page_055.json` / `page_056.json` 블록 수 100% 일치 (총 41블록)
- [ ] `reading_order`의 모든 ID가 `text_blocks`에 존재
- [ ] 모든 텍스트 블록에 `position(x, y, width, height, unit)` 및 `style_id` 존재
- [ ] `assets` 파일 경로가 실제 로컬 파일과 일치
