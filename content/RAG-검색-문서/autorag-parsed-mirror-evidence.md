---
title: "AutoRAG 파싱본 검색: 코드를 찾고 원문으로 돌아가기"
source: https://github.com/Marker-Inc-Korea/AutoRAG/pull/2247
type: technical-note
category: RAG-검색-문서
tags: [rag, document-parsing, retrieval, citation, technology-radar]
researched: 2026-11-30
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# AutoRAG 파싱본 검색: 코드를 찾고 원문으로 돌아가기

**PDF에서 문서 코드를 찾았다면, 그 코드의 출처와 주변 내용도 바로 확인할 수 있어야 한다.** AutoRAG는 파싱된 Markdown을 검색한 뒤 일치 위치를 원본 페이지나 섹션과 연결한다.

## 동작

설정된 문서 폴더에서 `grep`은 바이너리 원본을 직접 훑는 대신 파싱본을 검색한다. 일치 항목에는 원본 경로와 찾을 수 있는 페이지·섹션 정보가 붙는다. `read`에는 검색 결과와 같은 줄 번호를 넘길 수 있고, 원본이 마지막 갱신 뒤 바뀌면 검색 결과에 표시한다. [PR #2247](https://github.com/Marker-Inc-Korea/AutoRAG/pull/2247)

작성자가 공개한 PDF·DOCX·XLSX·PPTX·TXT 150개 실험에서, 파싱본 검색은 정확한 식별자 질의 25개를 모두 찾았다. 같은 실험에서 MinSync SPLADE는 상위 1개 18/25, 상위 10개 25/25였다. 매칭 검색과 순위 검색의 집계 조건이 달라 이 수치를 그대로 품질 우열로 볼 수는 없다. [실험 조건과 결과](https://github.com/Marker-Inc-Korea/AutoRAG/pull/2247)

## 한계

이 실험은 식별자를 찾는 과제다. HWP/HWPX 성능과 답변 품질은 측정하지 않았다. 별도 [이슈 #2164](https://github.com/Marker-Inc-Korea/AutoRAG/issues/2164)에서는 문서는 찾았지만 다음 청크의 마지막 목록 항목이 상위 300개에도 없었다. 단일 질문 사례이며, 제보자는 에이전트 로그를 확인하지 않아 누락 원인까지 확정하지 않았다.

## 검증 아이디어

문서 코드는 첫 청크에, 필수 조건은 다음 청크에 둔 예제를 만든다. 같은 입력 예산으로 검색 결과만 사용하는 방법과, 일치 위치 주변을 제한해서 더 읽는 방법을 비교한다. 정답 문서 발견, 목록 전체 확보, 원본 페이지 일치, 최종 답변을 따로 센다.

## 기록

- **출시**: 2026-11-26, [AutoRAG v2.16.0](https://github.com/Marker-Inc-Korea/AutoRAG/releases/tag/v2.16.0).
- **수집**: 2026-11-30 KST. Assess / 읽기 전.
- **검증 범위**: 공개 릴리스, PR 본문과 이슈를 확인했다. 벤치마크나 도구를 재실행하지 않았다.
