---
title: "Pydantic AI: 샌드박스 생성과 참조 저장 사이에서 죽었을 때"
type: research-note
tags: [technology-radar, pydantic-ai, sandbox, durability, recovery]
source: https://github.com/pydantic/pydantic-ai/pull/16987
researched: 2026-12-26
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# Pydantic AI: 샌드박스 생성과 참조 저장 사이에서 죽었을 때

외부 샌드박스 생성에 성공했더라도 그 참조를 영속 저장하기 전에 워커가 죽으면 재시도가 새 샌드박스를 만들 수 있다. Pydantic AI의 수정은 명령 복구보다 앞선 자원 생성의 멱등성과 워커 교체 경계를 검토하는 사례다.

## 동작

[PR #16987](https://github.com/pydantic/pydantic-ai/pull/16987)은 Modal과 Daytona 백엔드가 워크스페이스를 처음 확보할 때 무작위 이름을 백엔드 인스턴스에만 보관하던 문제를 다룬다. 같은 인스턴스의 재시도와 달리 새 워커에서는 이름이 바뀌어 기존 자원을 찾지 못할 수 있다.

수정 후 Temporal, DBOS, Prefect에서는 워크플로가 재생할 수 있는 생성 토큰을 만든다. `WorkspaceCallParams.create_token`으로 전달된 토큰에서 이름을 유도하므로, 동일한 생성의 재시도는 그 이름으로 이전 샌드박스를 찾을 수 있다. 호출자가 같은 `run_id`를 사용하는 서로 다른 실행까지 합치는 방식은 아니다. PR의 회귀 테스트가 이 구분을 포함한다.

[DBOS v2.82.0 구현](https://github.com/pydantic/pydantic-ai/blob/v2.82.0/pydantic_ai_slim/pydantic_ai/durable_exec/dbos/_durability.py#L329-L338)은 새 토큰을 step으로 기록하고 과거 실행 이력은 패치 분기를 통해 토큰 없이 재생한다. 기존 워커가 새 step을 포함한 이력을 복구하면 불일치할 수 있어, 자원 재연결과 코드 버전 간 재생 호환성을 따로 봐야 한다.

## 한계

[후속 이슈 #16980](https://github.com/pydantic/pydantic-ai/issues/16980)은 나머지 내구 실행 엔진 및 백엔드의 미해결 범위를 정리한다. 현재 변경을 범용적인 정확히 한 번 생성 보장으로 해석할 수 없다. 예를 들어 [Daytona 태그 코드](https://github.com/pydantic/pydantic-ai/blob/v2.82.0/src/pydantic_ai_harness/pydantic_ai_harness/daytona_sandbox/_backend.py)는 기존 이름의 자원이 삭제 중이면 다른 무작위 이름으로 생성한다. 그 시도에서 다시 워커가 죽는 경우는 원래 이름으로 찾는 복구 경로를 벗어난다. 기존 참조가 사라졌을 때 재연결하는 경로는 조용히 새 자원으로 대체하지 않는다.

이름이 같다는 사실은 자원이 준비되었거나 파일·프로세스가 복원되었다는 증거가 아니다. 생성 식별자, 준비 상태, 영속 참조, 이전 워커의 늦은 결과를 차단하는 실행 권한은 각각 구분해야 한다.

## 다음 검증

1. 가짜 자원 공급자에서 생성 완료 직후 참조 저장 전에 중단하고 새 백엔드로 재시도한다. 같은 자원 ID, 준비 여부, 살아 있는 자원 수와 참조를 각각 확인한다.
2. 독립 생성 두 건은 분리되는지, 삭제 중인 자원의 대체 생성 후 다시 실패하면 어떤 자원이 남는지 확인한다. 누적 생성 횟수와 현재 자원 수를 분리한다.
3. 새·이전 워커와 새·이전 이력의 조합, 늦은 이전 워커의 참조 기록을 별도로 검사한다.

## 출처와 검증 범위

- **원문**: [PR #16987](https://github.com/pydantic/pydantic-ai/pull/16987), [후속 이슈 #16980](https://github.com/pydantic/pydantic-ai/issues/16980), v2.82.0 태그 소스.
- **발행·수정일**: PR 2026-12-10 병합, 후속 이슈 같은 날 생성.
- **수집일**: 2026-12-26 KST
- **상태**: Languages and frameworks / Assess · 읽기 전
- **검증 범위**: 공개 변경 및 태그 코드 정적 검토. SDK·공급자 실행이나 운영 효과 검증 없음.
