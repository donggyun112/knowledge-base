---
title: "DBOS: 작업을 되감아도 이전 스트림은 남는다"
type: research-note
tags: [technology-radar]
source: https://docs.dbos.dev/python/reference/contexts#rewind_workflow
researched: 2026-12-03
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# DBOS: 작업을 되감아도 이전 스트림은 남는다

DBOS에서 끝난 작업을 이전 단계로 되감으면 워크플로 ID는 그대로고, 새 스트림 출력은 이전 출력 뒤에 붙는다. 작업 ID만으로 사용자 화면에 보여줄 실행 시도를 구분할 수 없는 사례다.

## 어떻게 동작하나

`rewind_workflow`는 종료 상태의 작업을 지정 단계부터 다시 실행한다. 그 전의 기록된 결과는 재사용하고, 지정 단계 이후의 결과는 버린다. 이때 그 구간에서 소비된 메시지와 미소비 메시지는 삭제하지만, 기존 스트림 내용과 자식 워크플로는 유지한다. 별도 ID를 만드는 `fork_workflow`와 다르다. [공식 API](https://docs.dbos.dev/python/reference/contexts#rewind_workflow)

태그의 [스트림 테스트](https://github.com/dbos-inc/dbos-transact-py/blob/3.7.0/tests/test_rewind.py#L267-L283)는 두 번째 실행 뒤에도 첫 실행의 두 항목이 같은 오프셋에 남고 새 두 항목이 뒤에 붙는지 확인한다. 키로 조회하는 이벤트 값과 스트림은 다르다. 같은 문서에서 키로 조회하는 이벤트는 되감기 지점 이전 값으로 돌아간다고 명시한다.

## 어디까지 보장하나

메시지 삭제는 이미 사용자에게 보인 출력이나 외부 시스템의 변경을 취소하지 않는다. 장애로 중단된 작업을 마지막 완료 단계부터 복구하는 기능과, 운영자가 종료된 작업을 특정 단계로 되감는 기능도 별개다. [일반 장애 복구](https://docs.dbos.dev/production/workflow-recovery)

## 다음 검증

가짜 외부 서비스가 쓰기를 한 뒤 로컬 영수증 기록이 누락되는 사례를 만든다. 중단된 작업의 일반 복구와 완료 또는 실패 상태가 된 작업의 운영자 되감기를 별도 사례로 비교한다. 스트림 오프셋, 화면에 반영된 시도, 승인 요청의 재생 여부, 외부 쓰기 횟수를 따로 검사한다. 실행 시도 식별자는 바뀌더라도 동일한 외부 작업의 식별자는 유지하고, 결과가 불명확하면 재호출 전에 확인하는 것이 검증 가설이다.

## 자료와 확인 범위

- 릴리스: 단일 작업 되감기는 [3.1.0](https://github.com/dbos-inc/dbos-transact-py/releases/tag/3.1.0)에 기재됐다. 확인한 테스트는 [3.7.0](https://github.com/dbos-inc/dbos-transact-py/releases/tag/3.7.0) 태그다.
- 수집: 2026-12-03 KST. 공식 문서와 업스트림 테스트를 읽었고 SDK나 외부 서비스를 직접 실행하지 않았다.
