---
title: "Pydantic AI: 한국어 도구 검색과 캐시를 따로 보기"
type: research-note
tags: [technology-radar]
source: https://github.com/pydantic/pydantic-ai/pull/15844
researched: 2026-12-07
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 한국어 도구 검색과 캐시를 따로 보기

Pydantic AI v2.79.0의 로컬 키워드 검색은 한글 단어를 도구 이름과 설명에서 찾지만, 띄어쓰기를 바꾸면 놓칠 수 있다. 찾은 도구를 Gemini에 보여줄 때는 요청의 도구 목록도 바뀌므로, 검색 품질과 캐시 비용은 따로 봐야 한다.

## 어떻게 동작하나

이전에는 ASCII 위주로 단어를 뽑아서 한글만 있는 질의가 빈 검색어처럼 처리될 수 있었다. 새 구현은 질의와 도구 이름·설명을 유니코드 단어 단위로 나누고 대소문자를 무시해 비교한다. [병합 PR과 테스트](https://github.com/pydantic/pydantic-ai/pull/15844/files) · [Tool Search 공식 문서](https://pydantic.dev/docs/ai/capabilities/tool-search/)

예를 들어 도구 설명에 `승인 요청 내역을 조회합니다`가 있고 이름과 설명 어디에도 붙여 쓴 형태가 없다면, 코드상 `승인`이나 `승인 요청`에는 매칭 근거가 있지만 `승인요청`에는 없다. 이 예시는 단어 일치 여부를 설명한다. 경쟁 도구보다 먼저 나온다거나 모델이 실제 호출한다는 뜻은 아니다.

## 어디까지 보장하나

형태소, 띄어쓰기 변형, 동의어를 알아서 처리하는 검색은 아니다. 유니코드 정규화와 결합 문자 처리는 이 변경에 포함되지 않았다. 그리고 도구가 검색됐다는 건 모델에 선택지가 생겼다는 뜻이지, 실행 권한을 얻었다는 뜻은 아니다. [정규화 후속 이슈](https://github.com/pydantic/pydantic-ai/issues/16005)

Gemini에서 Pydantic AI가 로컬 검색으로 새 도구를 공개하면 다음 요청의 `tools` 배열에 도구 정의를 추가한다. 공식 문서에 따르면 변경된 도구 블록부터 캐시가 깨질 수 있지만, 그 앞의 고정 시스템 지시는 재사용될 수 있다. 요청 앞부분의 도구 정의를 바꾸지 않는 공급자의 네이티브 검색과는 다른 경로다. [공급자별 캐시 동작](https://pydantic.dev/docs/ai/tools-toolsets/tools-advanced/#tool-search-caching)

## 다음 검증

같은 도구 목록과 모델을 두고 전체 도구 공개와 검색 후 공개를 비교한다. 먼저 최대 후보 수를 고정하고 `승인`, `승인요청`, `RAG 평가`에서 정답 도구가 후보에 드는지 확인한다. 그다음 동일한 캐시 준비 조건에서 도구가 새로 공개된 요청과 그다음 요청의 캐시 읽기 토큰을 따로 기록한다. 검색 턴을 포함한 총 입력 비용과 실제 작업 성공률을 함께 비교해야, 도구 정의를 덜 보내는 게 이득인지 판단할 수 있다.

## 자료와 확인 범위

- 발행: [Pydantic AI v2.79.0](https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0), 2026-12-04.
- 수집: 2026-12-07 KST. 공개 릴리스·병합 코드·공식 문서 정적 검토. 라이브러리 실행, 모델 호출 및 비용 실측은 하지 않았다.
