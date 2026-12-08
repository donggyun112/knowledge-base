---
title: "Kordoc: 삭제된 표가 검색 근거로 남는지 확인하기"
type: research-note
tags: [technology-radar, rag, document-parsing, hwp]
source: https://github.com/chrisryugj/kordoc/releases/tag/v4.25.51
researched: 2026-12-08
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# Kordoc: 삭제된 표가 검색 근거로 남는지 확인하기

Kordoc v4.25.51은 변경 추적으로 삭제 표시한 HWP 표를 특정 조건에서 추출 결과에서 제외한다. 원본 파일이 그대로여도 파서를 바꾸면 검색 근거가 달라지므로, 새 추출 결과뿐 아니라 이미 색인된 예전 근거가 사라지는지까지 봐야 한다.

## 어떻게 동작하나

예를 들어 현재 표의 한도가 200만 원이고, 변경 추적으로 삭제된 표에는 100만 원이 남아 있다고 하자. 파서가 두 표를 모두 내보내면 검색기가 현재 정책을 묻는 질문에 예전 표를 가져올 수 있다. 숫자를 정확히 읽어도 근거로 삼은 문서 상태가 틀린 셈이다.

[Kordoc #281](https://github.com/chrisryugj/kordoc/pull/281)은 본문의 삭제 구간 안에 시작 표시가 있는 표와 그리기 개체를 추출에서 뺀다. 해당 HWPX 경로는 이미 같은 방식으로 제외했다. 이 변경은 **추출 결과**에 적용되며, 원본 파일에서 수정 이력을 지우지 않는다.

[AutoRAG v2.16.4의 파싱 계획](https://github.com/Marker-Inc-Korea/AutoRAG/blob/v2.16.4/src/mirror/sync.ts#L503-L514)은 파서 버전도 키에 포함한다. 원본 바이트가 바뀌지 않아도 다시 읽을 수 있다는 뜻이다. **재파싱, 오래된 청크 삭제, 바뀐 임베딩 입력의 재계산**은 각각 확인해야 한다.

## 어디까지 확인됐나

[공개 회귀 테스트](https://github.com/chrisryugj/kordoc/pull/281)는 삭제 구간 안의 표가 빠지고, 구간 밖이면 남는 합성 입력을 다룬다. [릴리스](https://github.com/chrisryugj/kordoc/releases/tag/v4.25.51)가 보고한 HWP 1,700건에서는 출력 변화가 없었다. 이 숫자는 문제의 빈도나 다른 파서 대비 정확도를 보여 주지 않는다. 모든 변경 이력, 개체 유형 또는 파서의 예외 경로에서 삭제 콘텐츠가 숨겨진다는 보장도 아니다.

## 작게 검증하기

1. 현재 표와 삭제 표시된 표에 서로 다른 값을 넣은 합성 HWP, HWPX 변환본, 영향 없는 대조 문서를 준비한다. 원본 바이트·청킹·검색 조건을 고정하고 파서 버전만 바꾼다.
2. 증분 갱신 후 현재 값은 검색되고, 이전 청크는 검색과 인용에서 빠지는지 확인한다. 검색 후보와 최종 답변을 따로 기록한다.
3. 다시 파싱한 파일의 바이트 수와 실제로 임베딩을 다시 계산한 입력 수를 분리한다. 영향 없는 대조 문서까지 재임베딩하는지 확인한다.

## 출처와 상태

- 공개: 2026-12-07 KST ([v4.25.51](https://github.com/chrisryugj/kordoc/releases/tag/v4.25.51))
- 수집: 2026-12-08 KST · Tools / Assess · 읽기 전
- 검증: 공개 릴리스, PR의 합성 테스트 설명, AutoRAG 태그 소스를 확인했다. 파서나 검색 파이프라인은 실행하지 않았다.
