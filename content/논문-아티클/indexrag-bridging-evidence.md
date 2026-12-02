---
title: "IndexRAG: 답변 개선과 원문 근거 손실"
type: research-note
tags: [technology-radar]
source: https://aclanthology.org/2026.findings-aacl.175/
researched: 2026-12-02
radar_quadrant: Techniques
radar_ring: Assess
reading_status: unread
---

# IndexRAG: 답변 개선과 원문 근거 손실

IndexRAG는 여러 문서에 걸친 관계를 짧은 연결문으로 미리 만들어 검색한다. 정답률이 오른 조건에서도 원문 근거를 덜 찾았다는 결과가 있어, 답변과 근거를 따로 평가할 때 읽을 만하다.

## 어떻게 동작하나

문서별 사실을 질문·답변 단위로 뽑고, 공통 개체가 있는 문서의 사실을 이어 새 검색 단위를 만든다. 원래 단위와 연결문은 같은 벡터 인덱스의 상위 결과 자리를 경쟁한다. 고정 원문 청크에 연결문만 더한 MuSiQue 비교에서는 답변 F1이 29.9에서 34.4로 올랐다. [논문 표 8](https://aclanthology.org/2026.findings-aacl.175.pdf#page=8)

## 어디까지 확인됐나

별도의 문서별 사실 추출 기준선에서 연결문을 추가하자 MuSiQue 정답 일치율은 18.1%에서 22.4%로 올랐지만, 원문 구절 Recall@10은 62.0%에서 52.8%로 떨어졌다. 부록 F에서 연결문은 검색에 그대로 경쟁시키고 최종 프롬프트에서만 빼자 F1은 29.1이었다. 이는 연결문이 가리키는 원문을 다시 채워 넣은 검증은 아니다. [표 9](https://aclanthology.org/2026.findings-aacl.175.pdf#page=8) · [부록 F](https://aclanthology.org/2026.findings-aacl.175.pdf#page=13)

## 다음 검증

기존 하이브리드 검색, 재순위 모델, 최종 입력 예산은 고정한다. 보조 색인의 연결문은 답에 싣지 않고, 참조하는 두 버전 고정 원문을 재순위 후보로 추가한다. 두 근거가 모두 선택된 비율과 인용 정확도를 따로 측정하고, 근거 하나를 제거한 질문에는 답을 보류하는지 확인한다. 연결문까지 프롬프트에 넣는 조건은 별도 대조군으로 둔다.

## 자료와 확인 범위

- 발행: [ACL Anthology](https://aclanthology.org/2026.findings-aacl.175/), 2026-11.
- 수집: 2026-12-02 KST. 논문 본문·표·부록 검토. 저자 실험을 재현하거나 별도 검색을 실행하지 않았다.
