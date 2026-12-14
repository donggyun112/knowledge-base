---
title: "ADK 평가: 케이스 순서가 점수를 바꿀 때"
type: research-note
tags: [technology-radar, evaluation]
source: https://github.com/google/adk-python/issues/8621
researched: 2026-12-15
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# ADK 평가: 케이스 순서가 점수를 바꿀 때

평가 도구에 앞선 케이스의 상태가 남으면 모델과 질문이 같아도 실행 순서에 따라 결과가 달라질 수 있다. Google ADK의 리셋 누락 사례는 점수 변동을 모델 탓으로 돌리기 전에 평가 환경부터 확인해야 하는 이유를 보여준다.

## 동작

ADK에서 도구가 모듈 메모리에 상태를 보관할 때 이를 지우는 함수로 `reset_data()`를 둘 수 있다. 하지만 [v2.16.1의 로컬 평가 서비스](https://github.com/google/adk-python/blob/v2.16.1/src/google/adk/evaluation/local_eval_service.py)는 추론 생성기에 리셋 함수를 넘기지 않는다. [이슈 #8621](https://github.com/google/adk-python/issues/8621)은 이 경로에서 이전 케이스가 남긴 도구 상태가 다음 케이스에 영향을 줄 수 있다고 보고한다.

[수정안 #8622](https://github.com/google/adk-python/pull/8622)는 해당 함수를 연결하고, 함수가 설정된 경우에만 케이스 추론을 순차 실행한다. 리셋만 추가한 채 병렬 실행하면 한 케이스가 다른 케이스의 도구 상태를 실행 도중 지워버릴 수 있기 때문이다. 지표 계산까지 순차화하는 제안은 아니다.

## 한계

수정안은 수집 시점에 미병합 상태였다. 리셋 함수가 지우지 않는 외부 저장소나 캐시까지 격리되는 것은 아니며, 이 사례를 모든 ADK 실행 경로의 동작으로 일반화할 수 없다.

## 다음 검증

같은 질문으로 A와 B를 만든다. A에는 답을 뒷받침하는 문서가 있고 B에는 없다. 각각을 깨끗한 상태에서 단독 실행한 다음, 환경을 공유하는 A→B와 B→A를 비교한다. B가 A의 문서를 인용하는지, 문서가 없다고 정상 답변하는지, 각 인용이 어느 케이스의 자료였는지를 기록한다. 의도적으로 캐시를 데운 비교군은 독립 반복 점수와 따로 집계한다.

## 자료와 확인 범위

- 이슈 #8621과 PR #8622: 2026-12-12 공개.
- 수집: 2026-12-15 KST. 태그 소스와 공개 이슈·수정안을 확인했다. SDK 실행이나 성능 측정은 하지 않았다.
