---
title: "Pydantic AI: 오래된 탭의 요청을 모델 실행 전에 막기"
type: research-note
tags: [technology-radar, agent-runtime]
source: https://github.com/pydantic/pydantic-ai/pull/18520
researched: 2026-12-20
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 오래된 탭의 요청을 모델 실행 전에 막기

두 탭이 같은 대화 ID를 써도 같은 분기를 보고 있다는 보장은 없다. Pydantic AI v2.83.0은 클라이언트가 마지막으로 본 저장 항목을 함께 보내면, 다른 분기에 새 요청을 붙이기 전에 거절할 수 있다.

## 동작

탭 A가 질문 2의 원래 답을 보고 있을 때, 탭 B가 질문 2를 편집해 새 분기를 저장했다고 하자. A에서 “아까 답변을 표로 만들어줘”라고 하면, 탭에는 옛 답이 보여도 서버는 편집된 분기를 읽을 수 있다. [병합 PR #18520](https://github.com/pydantic/pydantic-ai/pull/18520)은 UI가 본 이력의 끝을 요청과 함께 확인해 이 차이를 드러낸다.

[태그 문서](https://github.com/pydantic/pydantic-ai/blob/v2.83.0/docs/ui/overview.md#saving-to-a-conversation-store)에 따르면 Vercel AI는 요청 본문, AG-UI는 `forwardedProps`에 `pydanticAiEntryId`를 보낸다. 저장 이벤트의 마지막 `entry_ids` 항목이나 대화를 처음 불러올 때 서버가 함께 반환한 `head_id`를 사용한다. 편집·재생성 요청에서도 편집 대상 ID가 아니라 탭이 본 이력 끝의 ID를 보낸다.

[어댑터 소스](https://github.com/pydantic/pydantic-ai/blob/v2.83.0/pydantic_ai_slim/pydantic_ai/ui/_adapter.py)는 저장된 대화의 `head_id`와 대조한다. 맞지 않으면 새 모델 실행을 열지 않고, 대화를 다시 불러오라는 프로토콜 오류를 보낸다. 같은 대화라도 화면에 보인 이력과 실제 실행에 들어갈 이력을 맞추는 검사다.

## 한계

ID를 생략한 요청은 이전과 같이 서버의 현재 이력에 이어 붙는다. 이 동작은 오래된 분기를 자동으로 이어가거나 두 분기를 병합하는 기능이 아니다. 앱에서 이력 끝 ID를 전달하고 입력 초안을 보존한 채 새 이력을 보여주는 흐름을 별도로 마련하는 편이 좋다.

실행 시작 전 검사와 실행 중 다른 탭이 먼저 저장하는 경우도 다르다. 후자는 저장 충돌로 처리하며, 이미 실행된 외부 도구 효과까지 되돌린다는 보장은 없다. 실행 전 이력 확인을 외부 쓰기의 멱등성이나 권한 확인 대신 쓸 수 없다.

## 다음 검증

같은 대화를 두 탭에서 열고 B에서 편집을 저장한 뒤 A의 다음 입력을 보낸다. A가 오래된 ID를 보낸 경우, ID를 생략한 경우, 새로고침해 현재 ID를 보낸 경우를 나눠 모델 호출 수와 저장된 이력을 확인한다. 별도로 양쪽이 같은 ID로 요청을 시작하는 경우를 만들어 실행 전 거절과 실행 후 저장 충돌을 구분한다. 이때 외부 쓰기 대신 호출 횟수만 기록하는 테스트 도구를 쓰면 된다.

## 자료와 확인 범위

- [변경 PR #18520](https://github.com/pydantic/pydantic-ai/pull/18520): 2026-12-18 병합.
- [Pydantic AI v2.83.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0): 2026-12-19 공개.
- 수집: 2026-12-20 KST. 공식 릴리스, PR, 태그 문서와 구현을 대조했다. SDK 실행이나 외부 도구 호출은 하지 않았다.
