---
title: "Claude Resumable Messages: 응답이 끊겨도 도구는 턴 끝에 실행한다"
type: research-note
tags: [technology-radar, agent-runtime, tool-calling, recovery]
source: https://platform.claude.com/docs/en/build-with-claude/resumption
researched: 2026-12-23
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# Claude Resumable Messages: 응답이 끊겨도 도구는 턴 끝에 실행한다

Claude는 출력 한도나 서버 시간 제한에 걸린 응답을 이어 쓸 수 있게 됐다. 도구 호출을 완성한 시점과 실행해도 되는 시점이 달라져, 스트리밍 어댑터가 지켜야 할 턴 경계를 확인할 자료다.

## 동작

[Resumable Messages](https://platform.claude.com/docs/en/build-with-claude/resumption)는 `resumption-2026-10-08` 베타 헤더로 활성화한다. `max_tokens`, 서버 시간 제한, `pause_turn`에서 재개 토큰이 있으면 완성된 블록과 토큰을 다음 요청에 넘긴다. 미완성 블록은 서버가 다시 보내므로 요청 이력에 넣지 않는다. 화면에 이미 표시한 재생 델타를 생략하는 것과 메시지 블록을 정확히 구성하는 것은 별개다.

[클라이언트 도구 계약](https://platform.claude.com/docs/en/build-with-claude/resumption-special-cases#client-tools)은 다음과 같다.

1. 중간 응답에서 완성된 호출도 실행하지 않고 다음 재개 요청에 보존한다.
2. 최종 종료가 `tool_use`라면 해당 턴 전체에서 완성된 실행 대상 호출을 모아 실행한다. 마지막 응답에 새로운 호출 블록이 없어도 앞선 호출은 남아 있다.
3. 호출의 결과는 새 사용자 메시지로 보내며 이전 재개 토큰을 제외한다.

이는 [ADK의 잘린 Claude 호출 처리 PR #7558](https://github.com/google/adk-python/pull/7558)과 관련된 경계다. 이전 변경은 잘린 도구 호출이 실행되는 문제를 다뤘고, 새 계약은 여러 응답에 걸쳐 완성된 호출을 누적하는 경우까지 고려하게 한다.

## 한계

재개 토큰은 생성 중인 턴을 위한 것이지 워커의 체크포인트나 외부 쓰기 확인이 아니다. [오류 처리 문서](https://platform.claude.com/docs/en/build-with-claude/resumption-troubleshooting)는 서버에서 처리한 재시도가 과금되고 서버 도구가 다시 실행될 가능성을 명시한다. 첫 요청이 토큰을 받기 전에 끊기면 이 기능으로 재개할 수 없다. 토큰 없는 미완료 턴을 정리하고 새 사용자 메시지를 넣는 경로도 같은 턴 재개와 별도다. SDK 자동 재개나 제공 플랫폼 지원을 실제 어댑터에서 확인해야 한다.

## 다음 검증

모델을 호출하지 않고 저장한 응답 또는 모의 스트림으로 단일 응답, 앞 응답에 완성 호출이 있고 마지막 응답에는 호출이 없는 경우, 잘린 호출이 재생되는 경우를 비교한다. 턴 종료 전 호출 실행 0회, 최종 실행 대상별 1회, 멈춘 턴의 미완성 호출 실행 0회를 검사한다. 별도로 외부 작업의 반영 여부가 불명일 때에는 재개 토큰이 아니라 실행 원장과 대상 확인을 근거로 판단한다.

## 자료와 확인 범위

- [Claude Platform 릴리스 노트](https://platform.claude.com/docs/en/release-notes/overview#december-22-2026): 2026-12-22 베타 공개.
- 수집: 2026-12-23 KST. 공식 가이드와 공개 PR을 검토했다. SDK나 API는 실행하지 않았다.
