---
title: "Pydantic StepPersistence: 실패 기록을 바꾸면 재생도 달라진다"
type: research-note
tags: [technology-radar, agent-runtime, durable-execution]
source: https://github.com/pydantic/pydantic-ai/pull/12638
researched: 2026-12-22
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic StepPersistence: 실패 기록을 바꾸면 재생도 달라진다

도구 실패가 정확히 기록되도록 고쳤지만, 그 기록을 남기는 단계가 추가되면서 일부 진행 중인 작업은 새 코드로 재생할 수 없게 됐다. 프레임워크 업그레이드 전에 새 작업뿐 아니라 이전 버전의 실행 이력을 검증해야 하는 이유다.

## 동작

[PR #12638](https://github.com/pydantic/pydantic-ai/pull/12638) 이전에는 도구가 `ModelRetry`나 `ToolFailed`를 내면 실행이 다음 단계로 넘어가도 이력에 `started`가 남을 수 있었다. 수정 후에는 `failed` 상태와 실패 이벤트를 각각 기록한다.

[공식 StepPersistence 가이드](https://pydantic.dev/docs/ai/harness/step-persistence/#durable-execution)에 따르면, StepPersistence와 DBOS 또는 Temporal을 함께 쓰고 **기존 실행 이력에 이미 이 실패 경로가 있는 경우** 새 코드는 없는 단계를 재생하려다 오류를 낸다. 해당 작업을 기존 빌드에서 마치거나, 실행 엔진의 버전 라우팅을 써서 이전 이력은 이전 코드로 보내야 한다. DBOS에서는 라이브러리 버전 변경만으로 계산된 애플리케이션 버전이 바뀌지 않으므로 명시적으로 지정한다.

## 한계

`failed`는 실행기가 오류를 받았다는 뜻이지 대상 시스템이 쓰기를 하지 않았다는 증빙이 아니다. 반대로 일부 승인·실행 보류 경로에는 변경 후에도 `started`가 남는다. 승인 상태, 실행기 결과, 대상 시스템의 처리 확인을 따로 읽어야 한다. 이 변경만으로 외부 쓰기의 중복 실행을 막을 수는 없다.

## 다음 검증

구버전에서 도구 실패를 한 번 기록한 실행 이력과 성공만 기록한 이력을 각각 보존한다. 구버전에서 구버전으로 재생하는 대조군과 같은 이력을 신버전으로 읽는 경우를 비교하고, 버전 라우팅이 실패 이력을 구버전 워커로 보내는지 확인한다. 가짜 쓰기 도구로 승인 전, 쓰기 전 오류, 쓰기 후 응답 유실을 나눠 실제 반영 횟수와 확인 기록을 따로 센다.

## 자료와 확인 범위

- [PR #12638](https://github.com/pydantic/pydantic-ai/pull/12638): 2026-11-10 병합. [Pydantic AI v2.67.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.67.0)과 [Harness 0.67.0](https://pypi.org/project/pydantic-ai-harness/0.67.0/)에서 공개.
- 수집: 2026-12-22 KST. PR과 공식 문서를 대조했다. 패키지를 실행하거나 이전 이력 재생을 직접 재현하지 않았다.
