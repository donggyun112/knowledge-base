---
title: "ADK A2A: 화면에 보인 답변이 세션에 남는 조건"
type: research-note
tags: [technology-radar]
source: https://github.com/google/adk-python/commit/c4bdc846f2646549425f5ac5d98ea0eb7faebd96
researched: 2026-12-01
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# ADK A2A: 화면에 보인 답변이 세션에 남는 조건

원격 에이전트의 답변이 실시간 화면에 보였어도, ADK v2.15.1의 A2A 변환 경로에서는 마지막 청크가 없으면 세션에 남지 않을 수 있다. 같은 이벤트 ID로 청크를 묶는 일과 최종 답변을 저장하는 일을 따로 검증해야 하는 사례다.

## 왜 기록이 빠지나

v2.15.1의 레거시 변환기는 본문이 없는 업데이트를 건너뛴다. 본문이 있으면 같은 아티팩트의 청크가 이벤트 ID를 공유하지만, `last_chunk`가 아니면 부분 이벤트로 표시한다. 러너는 부분 이벤트를 세션에 추가하지 않는다. [변환기](https://github.com/google/adk-python/blob/v2.15.1/src/google/adk/a2a/agent/_remote_a2a_agent.py#L1805-L1836) · [러너](https://github.com/google/adk-python/blob/v2.15.1/src/google/adk/runners.py#L1545-L1561)

## 왜 수정이 되돌아갔나

앞선 버전은 청크를 모아 완성된 이벤트를 한 번 더 내보냈다. 이때 청크와 최종 본문을 모두 클라이언트에 전달한 한 통합 사례에서 답변이 이중 표시됐고, v2.15.1은 저장 변경을 되돌렸다. 모든 A2A 변환 경로의 동작을 뜻하지 않는다. [되돌림과 이유](https://github.com/google/adk-python/commit/c4bdc846f2646549425f5ac5d98ea0eb7faebd96)

## 다음 검증

합성 응답 두 개를 준비한다. 첫 번째는 텍스트 청크 두 개와 종료 상태만, 두 번째는 같은 청크 뒤에 전체 본문을 담은 최종 이벤트까지 보낸다. 실시간으로 이어 붙인 본문, 최종 표시 횟수, 세션을 새로 열었을 때 저장된 본문의 완전성을 각각 검사한다.

## 자료와 확인 범위

- [ADK v2.15.1](https://github.com/google/adk-python/releases/tag/v2.15.1): 릴리스 노트 기준 2026-11-24.
- 수집: 2026-12-01 KST. 태그 소스와 되돌림 기록을 확인했다. SDK 설치나 UI 재현은 하지 않았다.
