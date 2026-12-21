---
title: "Pax: 실행 중 입력을 같은 턴에 넣을 때"
type: research-note
tags: [technology-radar, agent-runtime, steering]
source: https://github.com/pydantic/pydantic-ai/pull/18420
researched: 2026-12-21
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# Pax: 실행 중 입력을 같은 턴에 넣을 때

Pax 0.83.0 터미널에서 작업 중 누른 Enter는 새 실행을 시작하지 않고, 현재 턴의 다음 모델 요청에 입력을 전달한다. 같은 턴의 수정, 턴이 끝난 뒤 시작하는 후속 요청, 독립적인 병렬 실행을 구분하기 좋은 사례다.

## 동작

[PR #18420](https://github.com/pydantic/pydantic-ai/pull/18420)에 따르면 기본값에서 작업 중 **Enter**는 현재 턴의 다음 체크포인트에 전달하고, **Alt+Enter**는 턴이 끝난 뒤 실행할 입력으로 넣는다. 도구가 실행 중이라면 현재 도구 작업을 마친 뒤 가능한 다음 모델 요청에 반영한다. 이미 진행 중인 모델 요청이나 도구를 이 키로 끊는 동작은 아니다.

이전에 턴 종료 후 실행하도록 넣어 둔 입력은 순서와 설정을 유지한다. 나중에 보낸 수정이 먼저 현재 모델 요청에 들어갈 수 있다. 실행이 이미 끝나 스티어링을 받을 수 없는 종료 경계에서는 새 입력을 후속 큐에 한 번 넣는다. 접수됐지만 모델이 끝내 읽지 못한 입력은 별도로 표시한다.

## 한계

변경 범위는 터미널 입력과 CLI의 세션 간 전송 기본값이다. 사용자가 저장한 `after-turn` 설정, 웹 UI와 플러그인 전송의 기본값은 유지된다. 세션 간 메시지를 전달한다고 사용자 권한이 생기거나, 스티어링으로 승인 대기 중인 도구가 승인되지는 않는다. [PR의 변경 범위와 예외](https://github.com/pydantic/pydantic-ai/pull/18420)는 이미 실행한 효과를 취소한다는 보장도 하지 않는다.

## 다음 검증

실행 A에서 카운터만 올리는 가짜 도구를 잠시 멈춘 뒤, 일반 입력 B와 명시적 후속 입력 C를 보낸다. 각 입력의 접수 시각, 그 입력을 포함한 모델 요청의 실행 ID, 도구 효과가 발생한 시각을 따로 기록한다. B가 A에 들어갔는지, C가 A 종료 뒤 시작했는지, 독립 실행을 허용한 대조군만 A 도중 새 ID를 받는지 비교한다. A의 마지막 요청 직후에도 보내서 후속 큐에 한 번만 들어가는 경우와 접수됐지만 읽히지 않은 경우를 구분한다.

## 자료와 확인 범위

- [Pax 0.83.0 패키지](https://pypi.org/project/pydantic-ai-pax/0.83.0/)와 [Pydantic AI v2.83.0 릴리스](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0): 2026-12-19 공개.
- 수집: 2026-12-21 KST. PR의 동작 표와 테스트 설명, 릴리스 및 패키지 공개를 대조했다. Pax를 실행하거나 모델을 호출하지 않았다.
