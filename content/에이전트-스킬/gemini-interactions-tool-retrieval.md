---
title: "Gemini 도구 검색: 첫 턴에서 줄어든 토큰은 어디로 가나"
type: research-note
tags: [technology-radar, gemini, tool-search, prompt-caching]
source: https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval
researched: 2026-12-12
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# Gemini 도구 검색: 첫 턴에서 줄어든 토큰은 어디로 가나

Gemini Interactions는 도구 정의 전체를 서버에 보내되, 모델에는 필요한 정의만 나중에 보여줄 수 있다. 첫 요청의 입력 토큰이 크게 줄어도, 실제 검색과 후속 턴까지 합산해야 비용을 비교할 수 있다.

## 어떻게 동작하나

서버 검색 모드에서 앱은 전체 함수 정의를 보내고, 미룰 도구에 `defer_loading`을 설정한다. Gemini는 처음에는 검색용 목록만 모델에 넣고, 필요한 함수의 전체 정의를 찾은 뒤 호출을 제안한다. 앱이 그 함수를 실행하고 결과를 돌려준다. Google은 후속 요청에도 전체 도구 목록을 다시 보내도록 권장한다. [도구 로딩 방식](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#choose-a-tool-loading-strategy) · [호출과 결과 반환](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#complete-the-server-side-tool-loop)

## 어디까지 확인됐나

Google의 40개 도구 예시에서 **도구를 호출하지 않은 턴**의 입력은 전부 공개 9,193 → 지연 로딩 3,595 → 짧은 설명까지 사용 875 토큰이었다. 실제 검색을 한 별도 예시는 초기 입력 190토큰과 내부 검색·호출 단계 입력 287토큰을 다른 필드로 보고한다. 이미 불러온 도구 정의는 다음 턴 이력에도 남을 수 있다. 따라서 앞의 절감률을 네트워크 전송량이나 세션 전체 청구액에 적용할 수 없다. [사용량·가격](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#token-usage-and-pricing) · [검색 응답 예시](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#inspect-server-side-retrieval-steps)

Google Cloud 기준으로 이 기능은 **Interactions API Preview의 사용자 정의 함수**에 해당한다. `generateContent`나 원격 MCP 도구에 같은 옵션을 적용할 수 없다. 앱이 이력을 직접 보내면 검색 이벤트와 서명도 원본대로 전달해야 한다. [[에이전트-스킬/pydantic-korean-tool-search-cache|Pydantic AI의 로컬 도구 검색]]과는 검색 주체와 이력 처리 방식이 다르다. [제약](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#limitations) · [이력 직접 전달](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval#circulate-retrieval-steps-and-signatures-in-stateless-mode)

## 작게 검증하기

같은 모델과 40개 함수 정의를 고정하고 전부 공개하는 방식과 서버 지연 로딩을 비교한다. 도구 없는 질문 → 조회 함수가 필요한 질문 → 같은 함수에 대한 후속 질문을 한 세션으로 묶는다. 요청 바이트, 초기 입력·캐시 읽기·검색 입력 토큰, 지연 시간과 정답 함수 호출 여부를 따로 기록하고, 최종 비교는 세 턴 전체 비용으로 한다.

## 출처와 상태

- 원문 수정일: 2026-12-11 UTC ([Google Cloud 공식 가이드](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/tool-retrieval)).
- 수집: 2026-12-12 KST · Platforms / Assess · 읽기 전.
- 검증: 공식 가이드와 공개 사용량 예시를 검토했다. API 호출이나 비용 실측은 하지 않았다.
