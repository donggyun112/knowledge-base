---
title: "Pydantic AI: 도구가 사라졌을 때 모델 통지와 실행 거절"
type: research-note
tags: [technology-radar, pydantic-ai, agent, tools, durability, authorization]
source: https://github.com/pydantic/pydantic-ai/pull/16804
researched: 2026-12-25
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 도구가 사라졌을 때 모델 통지와 실행 거절

모델에게 보낼 도구 목록에서 기능을 숨기는 것과 이미 알고 있는 그 기능을 실행 단계에서 거절하는 것은 다르다. Pydantic AI의 도구 철회 기록은 이 차이를 다루면서 이전 실행의 재생 호환성까지 고려한다.

## 동작

[Pydantic AI v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)의 [PR #16804](https://github.com/pydantic/pydantic-ai/pull/16804)는 이미 모델에게 제공한 함수 도구가 다음 단계의 도구 집합에서 사라질 때 메시지 이력에 `ToolAvailabilityDeltaPart.tools_removed`를 기록한다. 동적 도구 집합이나 준비 훅의 필터링, 도구별 준비 함수, 모델 요청 전 훅 등이 그 원인이 될 수 있다. 이후 모델에 철회를 알리고, 그 이름을 다시 호출하면 실행하지 않고 오류를 돌려준다.

[태그의 ToolManager 구현](https://github.com/pydantic/pydantic-ai/blob/v2.84.0/pydantic_ai_slim/pydantic_ai/tool_manager.py#L1112-L1154)은 현재 호출의 도구 정의뿐 아니라 메시지 이력으로 접수 가능한지를 검사한다. 특히 요청 전 훅이 모델에 보낼 목록에서만 제외한 도구는 내부 정의가 여전히 존재할 수 있다. 그 경로의 실행 거절이 새 동작이라 Temporal/DBOS의 이전 영속 이력과는 패치 마커로 구분한다. 동작 변경 전에 기록한 실행은 당시의 경로로 재생될 수 있다.

[회귀 테스트](https://github.com/pydantic/pydantic-ai/blob/v2.84.0/tests/test_tool_removal.py#L223-L257)는 첫 호출은 정상 실행되고, 철회 뒤 두 번째 호출은 실행되지 않으며, 기록과 모델 통지도 한 번 생성되는지를 확인한다. [재생 게이트 테스트](https://github.com/pydantic/pydantic-ai/blob/v2.84.0/tests/test_tool_removal.py#L285-L300)는 내부에 여전히 정의된 도구가 패치 여부에 따라 다른 경로를 사용하는 경우를 다룬다.

## 한계

[도구 고급 가이드](https://github.com/pydantic/pydantic-ai/blob/v2.84.0/docs/tools-advanced.md#mid-run-tool-removals)에 따르면 일반 철회에서는 도구 목록의 정의가 제거되므로 캐시 접두사가 바뀔 수 있다. 기록이 요약 과정에서 사라지는 경우나 도구가 다시 추가되는 경우는 별도다. 이전 실행에서 해당 도구의 정의만 모델에 제시하고 그 이력이 남지 않았다면, 다음 실행에서 철회를 기록할 근거가 없는 경우도 있다.

[코드에서 capability를 해제하는 경로](https://github.com/pydantic/pydantic-ai/blob/v2.84.0/docs/capabilities/on-demand.md#unloading-from-code)는 다르다. 제공한 정의를 유지해도 호출은 거절하고, `reloadable=False`로 해제한 상태는 컴팩션이나 클라이언트의 조작된 재로드 기록으로 바뀌지 않도록 처리한다. Code Mode·Tool Bridge처럼 도구를 다른 도구 뒤로 옮기는 구조는 일반 철회로 취급하지 않는다.

이는 도구 노출 및 호출 가용성을 관리하는 기능이지 외부 권한 전체의 강제나 이미 실행 중인 호출의 취소 보장이 아니다. 실행 직전의 실제 업무 권한, 이미 발생한 외부 효과 및 도구 정의의 변경 여부까지는 별도 확인이 필요하다.

## 다음 검증

부작용 없는 가짜 도구에 실행 횟수만 기록한다. 같은 이력에서 모델 목록에는 도구를 숨기되 내부 정의를 남기는 조건, 실제 정의를 없애는 조건, 해제한 capability의 정의를 유지하는 조건을 각각 구성한다. 이전 도구 호출을 다시 출력한 경우 모델 통지, 반환 오류, 실제 실행 횟수를 따로 확인한다. 재로드 가능 여부와 요약 전후, 서버가 보존한 이력과 클라이언트가 돌려준 이력을 나눠 본다. 영속 실행은 변경 전 이력과 변경 후 이력을 분리하여 패치 게이트를 확인한다.

## 자료와 확인 범위

- [PR #16804](https://github.com/pydantic/pydantic-ai/pull/16804): 2026-12-19 병합. [v2.84.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0): 2026-12-22 릴리스 표기.
- 수집: 2026-12-25 KST. 해당 태그의 가이드, 도구 실행 코드와 회귀 테스트 정적 검토. SDK 및 실제 모델 호출은 실행하지 않았다.
