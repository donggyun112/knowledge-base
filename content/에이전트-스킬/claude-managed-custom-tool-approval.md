---
title: "Claude Managed Agents: 도구 승인이 곧 실행 허가는 아니다"
source: https://platform.claude.com/docs/en/managed-agents/permission-policies
type: research-note
tags: [technology-radar, agent, tool-use, approval]
researched: 2026-12-11
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# Claude Managed Agents: 도구 승인이 곧 실행 허가는 아니다

초안 v7을 게시하라는 승인을 받았어도, 실행 직전에 초안이 v8로 바뀌거나 게시 권한이 사라졌다면 그대로 게시하면 안 된다. Claude Managed Agents는 호출별 승인 절차를 제공하지만, 실제로 어떤 버전을 게시할지는 앱이 확인해야 한다.

## 동작

커스텀 도구에 `always_ask`를 설정하면 호출마다 확인을 기다린다. `auto`는 서버가 허용·거절·확인 요청을 판단하고, Claude API에서 정책을 생략한 커스텀 도구의 기본값은 `always_allow`다. 사람이 확인해야 하는 도구라면 `auto` 대신 `always_ask`를 명시한다. [공식 권한 정책](https://platform.claude.com/docs/en/managed-agents/permission-policies)

앱은 승인 요청에 **도구 호출 이벤트 ID**로 답하고, 허용된 커스텀 도구를 실행한 뒤 결과를 돌려준다. 거절된 호출은 실행하지 않는다. 에이전트는 거절 결과를 받고, 진행을 막던 호출들이 모두 처리되면 세션을 이어갈 수 있다. [확인 이벤트와 결과 처리](https://platform.claude.com/docs/en/managed-agents/permission-policies#respond-to-confirmation-requests)

## 한계

에이전트 설정을 바꿔도 기존 세션에는 자동 적용되지 않는다. 기존 세션의 도구 설정 변경은 별도 작업이고, 세션이 대기 상태여도 열린 워크플로 실행이 있으면 변경이 거절된다. 자체 호스팅 샌드박스에서는 서버가 호출을 닫은 뒤에도 워커가 실행할 수 있다고 문서는 경고한다. [세션 설정 변경](https://platform.claude.com/docs/en/managed-agents/session-operations#updating-the-agent-configuration) · [비동기 호출 종료 규칙](https://platform.claude.com/docs/en/managed-agents/async-tools-rules)

따라서 게시 도구의 경계에서는 **사용자가 승인한 호출**, **현재 게시 조건을 통과했는지**, **실제로 게시된 버전**을 따로 기록하는 편이 낫다. 현재 권한과 승인된 버전을 확인하고, 저장소가 지원한다면 확인한 조건이 쓰기 순간에도 맞을 때만 반영한다.

## 검증 아이디어

가짜 게시기에 한 가지 정상 사례와 세 가지 대조군을 둔다. 승인 뒤 아무것도 바뀌지 않으면 v7이 한 번 게시되어야 한다. 초안이 v8로 교체됐거나 권한이 철회됐으면 게시가 없어야 하고, 같은 호출이 다시 전달돼도 게시 횟수가 늘지 않아야 한다. 채점은 승인 응답이나 모델 메시지가 아니라 저장된 게시 버전과 횟수로 한다.

## 기록

- **발행**: 2026-12-09, [Claude Platform 릴리스 노트](https://platform.claude.com/docs/en/release-notes/overview#december-9-2026). Managed Agents 베타 기능.
- **수집**: 2026-12-11 KST. Assess / 읽기 전.
- **검증 범위**: 공식 릴리스·API 문서 검토. 실제 호출, 배포, 장애 재현은 하지 않았다.
