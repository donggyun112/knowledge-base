---
title: "AutoRAG: 중복 파싱 경로를 빼도 필요한 근거를 찾는가"
type: research-note
tags: [technology-radar, rag, document-parsing, retrieval, evaluation]
source: https://github.com/Marker-Inc-Korea/AutoRAG/pull/2344
researched: 2026-12-09
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# AutoRAG: 중복 파싱 경로를 빼도 필요한 근거를 찾는가

Dazzi v0.7.5에서 빠진 건 벡터 검색이 아니라, 같은 원본을 한 번 더 스캔하고 파싱하던 Jikji 경로다. 이 사례는 별도 검색 경로를 유지할지 결정할 때, 남들이 못 찾은 파일 수와 실제 답변에 들어간 근거를 왜 따로 세야 하는지 보여준다.

## 동작

Jikji는 AutoRAG가 미리 파싱해 둔 문서 사본을 쓰지 않고 원본 폴더를 다시 훑었다. [제거 PR](https://github.com/Marker-Inc-Korea/AutoRAG/pull/2344)과 [Dazzi 변경 내역](https://github.com/NomaDamas/AutoRAG-app/pull/768)은 이 경로를 제거한다. 기존 MinSync의 벡터 검색과 SPLADE 희소 검색은 유지한다.

남은 빈틈은 두 가지다. 일정 파일이나 자막에서 **본문을 못 읽었다면** [공용 파서에 형식을 추가하는 일](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2342)이 필요하다. 문서는 파싱됐는데 정답 파일이 **상위 후보에 들지 못했다면** [파일명·경로 검색을 보강하는 일](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2343)이 필요하다. 두 보강은 제안된 후속 작업이다.

## 한계

[작성자 분석](https://github.com/Marker-Inc-Korea/AutoRAG/pull/2344)에 따르면 HippoCamp 실행 기록 1,200여 건에서 Jikji만 열어 본 정답 파일의 기여분은 약 1.4~1.6%였다. 이 수치는 **열어 본 파일** 기준이지, 제거 후 답변 정확도가 그만큼 떨어졌다는 뜻이 아니다. 제거 뒤 기본 동작을 점검한 결과는 있지만, 같은 과제에서 전후 답변 품질이나 운영 비용을 비교한 결과는 PR에 없다.

## 검증 아이디어

같은 문서와 모델·입력 예산을 두고 보조 경로만 켜고 끈다. 같은 파일명이 서로 다른 폴더에 있는 경우, 필요한 형식을 파싱하지 못한 경우, 정답 파일은 맞지만 필요한 행이 첫 청크에 없는 경우를 각각 넣는다.

**정답 파일을 찾았는지 → 필요한 구절이 모델 입력에 들어갔는지 → 답변이 그 구절을 올바르게 인용했는지**를 따로 센다. 색인 시간과 저장 용량도 별도로 재면, 어느 실패는 기존 경로에서 고칠 수 있고 어느 실패는 보조 경로를 유지해야 막을 수 있는지 판단할 수 있다.

## 기록

- **발행**: 2026-12-06 AutoRAG 제거 PR 병합, 2026-12-07 [Dazzi v0.7.5](https://github.com/NomaDamas/AutoRAG-app/releases/tag/v0.7.5) 공개.
- **수집**: 2026-12-09 KST. Assess / 읽기 전.
- **검증 범위**: 공개 릴리스, PR 본문과 후속 이슈를 확인했다. 파서나 벤치마크는 실행하지 않았다.
