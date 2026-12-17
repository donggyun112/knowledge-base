---
title: "비전 RAG: 페이지를 찾는 것과 표의 셀을 읽는 것은 다르다"
type: research-note
tags: [rag, document-retrieval, multimodal, technology-radar]
source: https://medium.com/@manthapavankumar11/beyond-ocr-building-a-vision-first-rag-system-with-granite-qdrant-and-gemma-4-07a958313968
researched: 2026-12-17
radar_quadrant: Techniques
radar_ring: Assess
reading_status: unread
---

# 비전 RAG: 페이지를 찾는 것과 표의 셀을 읽는 것은 다르다

PDF를 텍스트 청크로 바꾸지 않고 페이지 이미지로 검색하고 답하는 구현이다. 표의 행·열 관계가 파싱 과정에서 사라지는 문제를 피할 수 있지만, 맞는 페이지를 찾았다고 맞는 셀까지 읽은 것은 아니다.

## 동작: 페이지를 고른 뒤 원본 이미지 읽기

1. **색인**: PDF를 150 DPI 페이지 이미지로 렌더링해 Azure Blob Storage에 보관한다. Qdrant에는 이미지 경로와 페이지 번호, Granite가 만든 페이지 요약 벡터와 세부 벡터를 넣는다. [IBM 모델 카드](https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2)
2. **검색**: 질문을 텍스트로 임베딩한다. 단일 벡터로 100페이지를 먼저 찾고, MaxSim으로 질문 토큰마다 페이지에서 가장 잘 맞는 세부 벡터를 찾아 점수를 합산한다. 이 단계는 첫 검색에서 빠진 페이지를 되살리지 못한다.
3. **답변**: 상위 3페이지의 이미지를 가져와 Gemma 4에 넘긴다. 페이지 번호로 출처를 표시하며, 어느 행이나 셀이 근거인지는 별도로 평가해야 한다. [작성자의 구현과 평가](https://medium.com/@manthapavankumar11/beyond-ocr-building-a-vision-first-rag-system-with-granite-qdrant-and-gemma-4-07a958313968)

## 한계: 검색 점수와 읽기 비용은 별개

작성자의 20문항 평가에서 Hit@3는 100%, Recall@3는 97.5%였다. 전자는 근거 페이지가 하나라도 상위 3개에 포함된 질문의 비율이고, 후자는 필요한 페이지를 얼마나 회수했는지 보는 지표다. 이 결과는 OCR 경로와 같은 조건에서 비교한 우위나 한국어 표의 셀 인용 정확도를 보여주지는 않는다.

OCR을 생략해도 페이지 렌더링·이미지 저장·멀티벡터 색인 비용은 남는다. 질의 때는 이미지 다운로드와 비전 모델 입력이 추가된다. 또 [IBM 모델 카드](https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2)는 작은 글씨나 빽빽한 페이지에서 검색이 어려울 수 있다고 밝힌다. 레이아웃을 보존하는 것과 작은 글씨까지 모델이 읽는 것은 다른 문제다.

## 다음 검증: 검색과 읽기를 나눠 비교

- **읽기부터**: 같은 정답 페이지를 준 상태에서 파싱 텍스트와 페이지 이미지를 비교한다. 두 행에 같은 값이 있는 표, 병합 헤더, 다음 페이지로 이어지는 표를 포함한다. 답 숫자뿐 아니라 페이지·행·열·단위가 모두 맞는지 채점한다.
- **검색은 그다음**: 텍스트 검색과 페이지 벡터 검색을 같은 문서와 질문으로 비교한다. 정답 페이지가 첫 후보에 없었는지, 재정렬에서 빠졌는지, 모델이 받았지만 틀리게 읽었는지를 분리한다.
- **비용은 단계별로**: 입력 페이지당 색인 용량, 쿼리 검색 시간, 이미지 전송량과 생성 지연을 따로 기록한다. 정답 페이지가 이미 후보에 들어오는 경우엔 페이지 이미지 읽기만 추가하는 쪽을 먼저 비교할 만하다.

## 수집 기록

- 원문 발행: 2026년 12월 (본문에서 절대 날짜 미확인).
- 수집: 2026-12-17 KST.
- 검증 범위: 원문 코드·평가 요약과 IBM 모델 카드 정적 검토. 모델 호출·검색 재현·비용 실측은 하지 않았다.
