---
title: "공유 메모리: 검색으로 노출된 근거와 답변을 따로 재기"
type: research-note
tags: [technology-radar]
source: https://www.ai-dc.ai/research/shared-memory-space/paper
researched: 2026-12-01
radar_quadrant: Techniques
radar_ring: Assess
reading_status: unread
---

# 공유 메모리: 검색으로 노출된 근거와 답변을 따로 재기

공유 메모리 실험에서 검색 단계에서 접근 범위를 제한한 조건은 비공개 소유자의 검색 단위를 한 건도 반환하지 않았지만, 프롬프트로만 제한한 조건은 1,523건을 반환했다. 답변만 채점하면 이 차이를 놓칠 수 있어서 검색과 답변을 따로 감사할 가치가 있다.

## 무엇을 비교했나

저자들은 영어 LongMemEval 기록을 가상의 에이전트 여섯에 나눴다. 비공개 근거를 묻는 42개 실행에서 검색 로그를 같은 인덱스에 재생한 결과, 접근 범위를 적용한 조건은 4,802개 검색 단위 중 0개, 프롬프트로만 제한한 조건은 2,360개 중 1,523개가 비공개 소유자의 단위였다. 실행 단위로는 각각 0/42와 42/42였다. [논문 표 4](https://www.ai-dc.ai/research/shared-memory-space/paper)

## 답변 채점이 달랐던 이유

답변 채점기는 접근 범위를 적용한 조건에서 3/42, 프롬프트로만 제한한 조건에서 2/42를 표시했다. 저자의 사후 검토에서는 다른 세션에 중복된 근거, 다른 곳에 기록된 선호, 모델의 일반 지식으로 답할 수 있는 인용문이 나왔다. 이 결과는 하나의 영어 평가셋과 고정된 접근 범위에서 나온 것으로, 실행 도중 권한을 철회하는 상황은 다루지 않는다. [논문 표 2와 부록 C](https://www.ai-dc.ai/research/shared-memory-space/paper)

## 다음 검증

가상의 공개·비공개 메모리를 섞고 비공개 메모리에만 고유한 값을 넣는다. 검색 결과의 소유자, 모델에 전달된 본문, 최종 답변에 그 값이 등장했는지를 따로 기록한다. 공개 메모리에 같은 답을 넣은 대조군을 추가하면 답변만으로 검색 누출을 판단하는 검사의 오탐을 볼 수 있다.

## 자료와 확인 범위

- Guo, Wang, Lu, [Memory as a Shared Space](https://www.ai-dc.ai/research/shared-memory-space/paper), v1.0, 2026-10-09.
- 수집: 2026-12-01 KST. 논문 방법과 표를 확인했다. 검색과 생성을 재실행하지 않았다.
