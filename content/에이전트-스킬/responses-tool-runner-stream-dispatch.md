---
title: Responses Tool Runner — 완성된 호출을 언제 실행할 것인가
source: https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L536-L648
type: implementation
category: 에이전트-스킬
tags: [research, agent, streaming, tool-use, technology-radar]
researched: 2026-11-29
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Responses Tool Runner — 완성된 호출을 언제 실행할 것인가

- **원문**: [공개 1차 자료](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L536-L648)
- **발행·수정일**: [v3.60.0 릴리스](https://github.com/openai/openai-python/releases/tag/v3.60.0)는 2026-11-26. 기능 최초 도입일은 확인하지 않았다.
- **수집일**: 2026-11-29 KST
- **상태**: Languages and frameworks / Assess · 읽기 전
- **검증 범위**: 공개 1차 자료 정적 검토. 실행 실험은 하지 않았다.

## 실행 시점은 권한과 다르다

OpenAI Python SDK의 **혼합 Responses 도구 러너**는 기본적으로 응답 완료 후 호출을 검증해 실행한다. 스트리밍에서 `eager=True`를 켜면 완성된 출력 항목이 도착했을 때 시작할 수 있다. `early_execution`에 이름을 지정하면 그 함수만 조기 실행 후보가 되고, 빈 정책은 모두 지연한다. 정책을 생략한 채 eager를 켜면 이름별 제한이 없다. 첫 보류 호출은 뒤에 오는 모든 항목의 실행도 막는다. 서버 도구를 요청에 선언하면 로컬 도구는 전체 응답 검증까지 기다린다. 이 동작은 해당 SDK 러너의 계약이지 모든 Responses 소비자의 동작은 아니다. [공식 동작 정의](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L595-L648)

## 완료 기록은 외부 효과의 증명이 아니다

`attempted_call_ids`는 시작 후 실패하면서 외부 상태가 바뀌었을 수 있는 호출을 포함한다. `completed_call_ids`는 SDK가 출력을 만들었다는 뜻이며 거부나 건너뛰기도 포함할 수 있다. 이미 실행한 효과는 나중에 스트림이 실패해도 되돌리지 않는다. 조기 실행 허용은 도구 승인이나 권한을 부여하지 않는다. [오류와 기록의 범위](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L536-L569)

[업스트림의 고정 버전 테스트](https://github.com/openai/openai-python/blob/v3.60.0/tests/lib/test_responses_tool_runner.py#L4489-L4534)는 조기 실행 후보, 보류 호출, 다시 조기 실행 후보 순서로 이벤트를 준다. 불완전 종료 등의 경우 첫 호출의 효과와 기록만 남고 후속 요청은 없다고 단언한다. 이 노트에서 그 테스트를 재실행하지 않았다.

## 작은 검증 제안

가짜 조회 A, 가짜 변경 B, 가짜 조회 C를 이 순서로 완료시키고 마지막 응답만 정상/불완전으로 바꾼다. 기본 정책, 조회만 허용하는 eager 정책, 서버 도구를 선언한 경우를 비교한다. 호출 시도, 생성된 SDK 출력, 독립 저장소에서 확인한 가짜 변경을 별도 열에 적는다. 조회 결과가 이미 돌아왔다는 이유로 뒤 작업까지 실행됐다고 처리하지 않는다.
