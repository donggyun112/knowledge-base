---
title: "DBOS Durable Retries: 재시도 설정도 재생 경로를 바꾼다"
type: research-note
tags: [technology-radar, agent-runtime, durable-execution, replay]
source: https://github.com/dbos-inc/dbos-transact-py/pull/990
researched: 2026-12-24
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# DBOS Durable Retries: 재시도 설정도 재생 경로를 바꾼다

DBOS의 영속 재시도는 실패한 시도와 다음 재시도까지의 대기를 각각 저장한다. 재시도 상한을 바꾸는 것만으로 후속 step의 식별자가 달라질 수 있어, 실행 중인 워크플로의 코드 업그레이드 조건을 확인할 필요가 있다.

## 동작

[PR #990](https://github.com/dbos-inc/dbos-transact-py/pull/990)과 [공식 step 문서](https://docs.dbos.dev/python/tutorials/step-tutorial#configurable-retries)에서는 `durable_retries=True`로 각 시도를 영속 체크포인트로 기록한다. 실패가 재시도 대상이면 실패 결과와 예정된 대기 종료 시각을 기록하고, 재생 시 이미 실패한 시도와 대기 기록을 읽어 이어간다.

[3.9.0의 구현](https://github.com/dbos-inc/dbos-transact-py/blob/3.9.0/dbos/_core.py)에서 `durable_retry_reserved_ids`는 첫 시도 외에 최대 시도 수의 두 배에서 두 개를 뺀 ID를 예약한다. [컨텍스트 구현](https://github.com/dbos-inc/dbos-transact-py/blob/3.9.0/dbos/_context.py)에서 step을 시작할 때 이 예약량을 포함해 후속 ID를 전진시킨다. 첫 시도가 성공해도 예약량은 동일하다.

| 첫 step ID가 10인 순차 워크플로 | 다음 step ID (코드 산술) |
| --- | ---: |
| 영속 재시도 없음 | 11 |
| 최대 3회 시도 | 15 |
| 최대 5회 시도 | 19 |

## 한계

표는 소스의 식에서 계산한 예시다. 실제 재생에서 설정 변경이 반드시 실패한다는 실험 결과는 아니다. 동일 코드 경로에서 재시도 옵션이나 상한을 바꾸면 과거 기록과 새 step 위치가 달라질 가능성이 있으므로 [업그레이드 계약](https://docs.dbos.dev/python/tutorials/upgrading-workflows)을 확인해야 한다. 저장된 대기는 다음 실행 시도를 예약하는 기록이지 해당 시도가 이미 시작되었다는 증거가 아니다.

외부 서비스에 쓰기가 반영된 뒤 체크포인트보다 먼저 프로세스가 종료될 수 있다. 영속 재시도는 외부 효과의 멱등성을 보장하지 않는다. 논리 작업 ID, 개별 시도 ID, 대상 시스템의 확정 기록을 따로 관리해야 한다.

## 다음 검증

격리된 두-step 워크플로에서 첫 시도 성공 후 중단을 만들고, 동일 버전 재생과 시도 상한만 변경한 재생의 후속 ID를 비교한다. 실패 후 대기 도중 종료와 가짜 외부 쓰기 직후 종료도 구분해 체크포인트, 실제 호출 횟수, 중복 효과를 센다. 기존 실행을 종료하거나 버전 경로를 분리한 경우와 대조한다.

## 자료와 확인 범위

- [PR #990](https://github.com/dbos-inc/dbos-transact-py/pull/990): 2026-12-01 병합. [3.8.0](https://github.com/dbos-inc/dbos-transact-py/releases/tag/3.8.0): 2026-12-15 공개.
- 수집: 2026-12-24 KST. 공식 문서와 3.9.0 태그 소스 검토. DBOS 실행·장애 주입은 하지 않았다.
