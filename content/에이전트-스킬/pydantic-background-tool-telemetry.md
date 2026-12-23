---
title: "Pydantic AI: 도구 시작 응답과 실제 실행 완료를 따로 추적한다"
type: research-note
tags: [technology-radar, agent-runtime, observability, durable-execution]
source: https://github.com/pydantic/pydantic-ai/pull/13152
researched: 2026-12-23
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 도구 시작 응답과 실제 실행 완료를 따로 추적한다

Pydantic AI의 BackgroundTools는 호출자에게 시작 메시지를 먼저 돌려주고 그 뒤 실제 작업을 추적한다. 트레이스의 종료와 작업의 결과 저장을 같은 의미로 해석하면 안 되는 사례다.

## 동작

[PR #13152](https://github.com/pydantic/pydantic-ai/pull/13152)와 [v2.82.0 가이드](https://github.com/pydantic/pydantic-ai/blob/v2.82.0/docs/harness/background-tools.md#telemetry)는 시작 응답의 `execute_tool`과 실제 작업의 `background_tools execute` span을 분리한다. 두 span은 호출 ID와 링크로 연결된다.

작업이 시작되기 전에 취소되면 작업 span 자체가 없다. 실행 중 중단의 span 상태는 설정하지 않으며 결과는 별도 outcome 속성으로 구분한다. 도구 결과는 실제 작업 span에 담기지 않고, 콘텐츠 추적을 켠 경우 결과가 전달되는 후속 모델 요청에서 확인할 수 있다.

## 한계

이 span은 프레임워크가 관찰한 실행 결과를 나타낼 뿐 외부 시스템에 쓰기가 확정됐는지 또는 영속 결과가 기록됐는지는 증명하지 않는다. [OpenTelemetry 관측 완전성 가이드](https://opentelemetry.io/docs/concepts/instrumentation/telemetry-completeness/)도 처리 지연과 telemetry 수집 지연을 별개로 측정하도록 안내한다. 빈 조회 결과만으로 실행되지 않았다고 판단할 수 없다.

[DBOS 사용 시의 계약](https://github.com/pydantic/pydantic-ai/blob/v2.82.0/docs/harness/background-tools.md#durable-execution)에서는 BackgroundTools가 일단 foreground로 실행되므로 위의 두 span이 항상 생성된다고 가정하면 안 된다. 명시적인 DBOS step과 별도로, 프레임워크의 [SpanReference](https://github.com/pydantic/pydantic-ai/blob/v2.82.0/docs/capabilities/custom.md#tracing)를 사용하면 다른 워커의 관측을 연결할 수 있다.

## 다음 검증

가짜 쓰기 대상과 명령 ID, in-memory exporter를 준비한다. 정상 완료, 시작 메시지 뒤 지연 완료, 대상에 쓰고 응답이 유실된 경우, 완료 단계 재생을 같은 조건에서 비교한다. exporter가 span을 버리는 경우에도 영속 기록과 대상 조회 결과로 결정한 상태가 바뀌지 않아야 한다. 도구 호출 ID와 논리 작업·실행 시도 ID는 구분하고, 실행 기록의 재사용과 실제 재실행 횟수를 따로 센다.

## 자료와 확인 범위

- [PR #13152](https://github.com/pydantic/pydantic-ai/pull/13152): 2026-12-11 병합. [v2.82.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0): 2026-12-16 공개.
- [OpenTelemetry 관측 완전성 가이드](https://opentelemetry.io/docs/concepts/instrumentation/telemetry-completeness/): 2026-12-14 수정.
- 수집: 2026-12-23 KST. 공개 문서와 PR 검토. SDK·영속 실행 엔진을 직접 실행하지 않았다.
