---
title: "OpenCode: 프롬프트 한 번 접수와 훅 한 번 실행은 다르다"
type: research-note
tags: [technology-radar]
source: https://opencode.ai/docs/build/plugins/server/#prompt-hooks
researched: 2026-12-02
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# OpenCode: 프롬프트 한 번 접수와 훅 한 번 실행은 다르다

OpenCode는 같은 프롬프트 ID의 중복 접수를 막지만, 접수 전에 작동하는 훅까지 한 번만 실행되지는 않는다. 접수의 멱등성을 외부 작업의 멱등성으로 착각하지 않으려면 읽을 만하다.

## 어떻게 동작하나

사용자 입력을 바꾸는 서버 플러그인 훅은 첨부·스킬 해석과 영속 받은편지함 접수 전에 실행된다. 이미 대기 중이거나 전달된 ID를 재전송하면 기존 접수 결과를 반환한다. 같은 ID의 두 요청이 동시에 들어오면 훅은 여러 번 실행될 수 있지만 성공한 접수는 하나만 남는다. [프롬프트 접수 훅](https://opencode.ai/docs/build/plugins/server/#prompt-hooks)

## 어디까지 보장하나

이 계약은 훅 안의 외부 쓰기를 보호하지 않는다. 중단도 별도 경계다. 서버 API에서 중단은 현재 서버 프로세스에서 실행 중인 에이전트를 대상으로 한다. `resume=true`면 대기 중인 스티어링이나 제어 작업을 진행할 수 있지만, 큐에 둔 후속 메시지는 계속 기다린다. 문서의 접수 규칙이 프로세스 장애 후 재개나 외부 효과 취소까지 보장하는 것은 아니다. [중단 API](https://opencode.ai/docs/api/#interrupt-session-execution)

## 다음 검증

같은 요청 ID를 동시에 두 번 보내 훅 실행 횟수와 영속 접수 건수를 따로 센다. 접수된 뒤 같은 ID를 재전송하면 훅이 다시 돌지 않는지 확인한다. 별도 사례로 작업을 실행하며 스티어링과 후속 메시지를 하나씩 넣고, 중단 뒤 실제 전달된 항목을 세션 로그에서 확인한다.

## 자료와 확인 범위

- 발행·수정일: 확인한 [서버 문서](https://opencode.ai/docs/build/plugins/server/#prompt-hooks)에는 미표기.
- 수집: 2026-12-02 KST. 현재 공식 문서의 계약을 확인했으며 특정 버전 바이너리 실행이나 장애 실험은 하지 않았다.
