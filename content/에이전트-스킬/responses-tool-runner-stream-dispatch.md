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

**호출 인자가 다 왔어도 응답 전체는 실패할 수 있다.** 조기 실행을 켜면 첫 조회는 이미 끝났지만, 뒤의 변경은 실행되지 않은 상태에서 스트림이 끊길 수 있다.

## 언제 실행하나

- **기본값:** 응답 전체가 끝나고 호출을 검증한 뒤 실행한다.
- **조기 실행:** 스트리밍에서 `eager=True`를 켜면 출력 항목이 끝나는 시점에 시작할 수 있다. `early_execution`으로 이름을 제한할 수 있다. 빈 정책은 모두 보류하고, 정책을 생략하면 이름별 제한이 없다.
- **순서:** 첫 보류 호출부터 뒤에 있는 모든 호출이 기다린다. 서버 도구를 선언한 요청은 로컬 호출 전체가 응답 검증 후 실행된다.

조기 실행은 승인이나 권한을 대신하지 않는다. 이 규칙은 Python SDK의 혼합 도구 러너에 한정된다. [공식 실행 규칙](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L595-L648)

## 장애 때 무엇을 확인하나

`attempted_call_ids`는 실행을 시도한 호출이다. 오류가 나도 외부 변경은 이미 일어났을 수 있다. `completed_call_ids`는 SDK가 출력을 만들었다는 뜻이다. 거부 또는 건너뜀 출력도 여기에 들어갈 수 있으니, 외부 변경이 중요하면 상대 시스템의 상태나 영수증을 따로 확인한다. [공식 기록 규칙](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L536-L569)

**검증 아이디어:** 가짜 조회 A → 변경 B → 조회 C를 주고 마지막 응답만 정상·불완전으로 바꿔 본다. 조회만 조기 실행할 때 A만 실행되고 B와 C가 대기하는지 확인한다. [업스트림 테스트](https://github.com/openai/openai-python/blob/v3.60.0/tests/lib/test_responses_tool_runner.py#L4489-L4534)에도 이 패턴이 있다. 여기서는 재실행하지 않았다.

## 출처와 검증 범위

- **원문**: [공개 1차 자료](https://github.com/openai/openai-python/blob/v3.60.0/docs/browser.md#L536-L648)
- **발행·수정일**: [v3.60.0 릴리스](https://github.com/openai/openai-python/releases/tag/v3.60.0)는 2026-11-26. 기능 최초 도입일은 확인하지 않았다.
- **수집일**: 2026-11-29 KST
- **상태**: Languages and frameworks / Assess · 읽기 전
- **검증 범위**: 공개 1차 자료 정적 검토. 실행 실험은 하지 않았다.
