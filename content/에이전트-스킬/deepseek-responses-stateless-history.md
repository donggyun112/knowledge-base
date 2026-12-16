---
title: "DeepSeek Responses: 응답 ID가 있어도 대화가 이어지지 않는 이유"
type: research-note
tags: [technology-radar, agent-runtime, responses-api]
source: https://api-docs.deepseek.com/guides/responses_api/
researched: 2026-12-16
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# DeepSeek Responses: 응답 ID가 있어도 대화가 이어지지 않는 이유

DeepSeek의 Responses API는 이전 응답 ID를 보내도 이전 대화를 불러오지 않는다. 공급자를 바꿀 때 요청이 성공했는지만 보면, 프레임워크가 앞선 대화와 도구 결과를 빼고 보낸 사실을 놓칠 수 있다.

## 동작

1. **공급자는 이전 이력을 저장하지 않는다.** [DeepSeek 공식 API 문서](https://api-docs.deepseek.com/guides/responses_api/#compatibility-details)에 따르면 `previous_response_id`와 `store`는 지원되지 않는다. 미지원 필드는 오류 없이 무시되고 응답에는 `store: false`가 표시된다.
2. **프레임워크는 서버가 이력을 갖고 있다고 가정할 수 있다.** [Pydantic AI v2.81.0 가이드](https://github.com/pydantic/pydantic-ai/blob/v2.81.0/docs/models/deepseek.md#responses-api)는 `openai_previous_response_id`를 설정하면 앞선 턴이 요청에서 빠질 수 있다고 경고한다. 이 조합에서는 설정을 비워 두고, 애플리케이션이 보관한 메시지 이력을 다음 실행에 넘긴다.
3. **이력을 다시 보내는 것과 도구를 다시 실행하는 것은 다르다.** Pydantic AI는 한 턴에 도구 호출이 텍스트·추론 항목 사이에 섞여 있으면 DeepSeek가 파싱할 수 있도록 요청 내 호출 항목을 뒤로 옮긴다. 바뀌는 건 요청의 배열 순서뿐이다. 애플리케이션 이력의 순서나 외부 도구의 완료 상태는 이 변환으로 바뀌지 않는다.

## 한계

[Flash-1214 발표](https://api-docs.deepseek.com/news/news261214/)의 병렬 도구 호출 성능 개선은 서버가 이력을 보관하거나 장애 때 미완료 호출을 복구한다는 뜻이 아니다. 이 노트는 공식 DeepSeek Responses 엔드포인트와 Pydantic AI 문서의 계약을 설명한다. 1214에서 새로 생긴 회귀나 다른 공급자·프록시의 동작을 확인한 것은 아니다.

## 다음 검증

가짜 재고 조회 도구 두 개가 각각 `A: 7`, `B: 11`을 반환하고 B가 먼저 끝나는 경우를 만든다. 같은 저장 이력으로 ① 응답 ID 설정 없이 전송, ② 응답 ID 설정을 켠 경우의 요청 본문을 비교한다. API 호출 전에도 두 도구 결과가 모두 들어 있고 각각 올바른 호출 ID와 연결되는지 확인할 수 있다.

그다음 A가 끝나기 전에 워커가 종료된 경우를 따로 본다. 완료된 B 결과를 이력에 다시 넣는 것과 A를 다시 실행해도 되는지는 별도 판정이다. 특히 결과를 모르는 쓰기 호출을 도구의 멱등성이나 별도 확인 없이 재시도하지 않는지 확인한다.

## 자료와 확인 범위

- Flash-1214 공식 발표: 2026-12-14. Pydantic AI [v2.81.0 릴리스](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0): 2026-12-11.
- 수집: 2026-12-16 KST. 공식 API 문서와 버전 고정 가이드를 확인했다. 모델 호출·장애 재현·벤치마크는 하지 않았다.
