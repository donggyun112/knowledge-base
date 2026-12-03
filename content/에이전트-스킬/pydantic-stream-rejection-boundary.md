---
title: "Pydantic AI: 이미 흘러간 답변을 거절하고 다시 시작할 때"
type: research-note
tags: [technology-radar]
source: https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0
researched: 2026-12-03
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 이미 흘러간 답변을 거절하고 다시 시작할 때

Pydantic AI v2.78.0은 이미 화면에 흘러간 모델 응답을 검증기가 거절하면, 재시도 전에 거절 신호를 내보낸다. 틀린 첫 답변과 새 답변을 하나로 이어 붙이지 않으려면 어떤 이벤트를 봐야 할지 알려준다.

## 어떻게 동작하나

출력 검증기가 재요청을 요구하는 등 지원되는 경로에서 `ModelResponseRejectedEvent`가 발생한다. Vercel AI 어댑터는 `data-model-response-rejected` 데이터 파트를 내보내고 재시도를 다른 스텝으로 구분한다. AG-UI 어댑터는 커스텀 이벤트를 보내고 재시도를 새 어시스턴트 메시지로 시작한다. [릴리스](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0) · [구현과 테스트](https://github.com/pydantic/pydantic-ai/pull/15126)

## 어디까지 보장하나

거절 신호는 이미 그려진 텍스트를 지우거나, 새로고침 뒤 같은 표시를 보장하지 않는다. 프런트에서 거절된 시도를 어떻게 표시하고 어떤 상태를 저장할지 정해야 한다. 모든 오류·폴백에 적용되는 신호도 아니다. 릴리스는 일부 내구 실행 엔진에서 이벤트 핸들러가 있는 진행 중 작업을 마친 뒤 업그레이드하라고 안내한다. [릴리스의 호환성 안내](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0)

별개 문제도 있다. [업스트림 이슈](https://github.com/pydantic/pydantic-ai/issues/7971#issuecomment-7297796935)의 Lambda 호환성 모의 테스트에서는 파일 단계가 체크포인트에서 복구될 때 이벤트가 다시 나오지 않았다. 이벤트를 기다리던 기능이 워크스페이스 호출을 건너뛰면서 엄격한 실행 순서 검증이 실패했다. 이는 UI 표식 수정과 다른 문제이며, [일반 이벤트 재생 수정안](https://github.com/pydantic/pydantic-ai/pull/15404)은 수집 시점에 미병합이다.

## 다음 검증

첫 응답은 검증기에서 거절하고 두 번째만 통과시키는 고정 스트림을 넣는다. 두 어댑터에서 거절 신호와 재시도 경계를 확인한 뒤, 실시간 화면과 다시 연 대화에서 두 답변이 섞이지 않는지 비교한다. 별도 복구 테스트에서는 이벤트를 받아 실행하는 작업의 순서가 최초 실행과 같은지 비교한다.

## 자료와 확인 범위

- 발행: v2.78.0, 2026-12-02.
- 수집: 2026-12-03 KST. 공개 릴리스·PR·이슈 정적 검토. 어댑터나 장애 복구를 직접 실행하지 않았다.
