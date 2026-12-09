---
title: "OpenMausBot: 저장소를 고치기 전에 두 기록을 비교한다"
source: https://github.com/milind-soni/OpenMausBot/pull/8945
type: research-note
tags: [technology-radar, agent, persistence, migration]
researched: 2026-12-10
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# OpenMausBot: 저장소를 고치기 전에 두 기록을 비교한다

OpenMausBot은 대화 저장소를 JSON에서 SQLite로 바꾸기 전에, 앱을 열었을 때 두 기록이 이미 일치했는지 확인한다. SQLite를 다시 채운 뒤에만 비교하면, 전환 전에 발견해야 할 누락이나 순서 오류까지 고쳐져서 보이지 않는다.

## 동작

기존 작업 폴더에서는 JSON이 여전히 기준이다. 시작할 때 JSON과 보조 SQLite를 **재구축 전에** 비교한다. 같은 원본을 반영했다고 기록된 SQLite라면, 행의 내용뿐 아니라 사용자가 보는 대화 목록의 정렬 순서도 확인한다. 같은 대화가 모두 있어도 화면에서 다른 순서로 나온다면 다른 결과다. [비교 구현](https://github.com/milind-soni/OpenMausBot/blob/v0.1.199/server/registry-load-compare.ts#L94-L218)

SQLite가 아직 채워지지 않았다면 비교를 건너뛴다. 원본 버전이 다르면 뒤처진 것으로 기록하고, 같은 원본을 반영했다고 표시했는데 내용이나 순서가 다르면 전환을 막는다. 차단 기록은 SQLite 밖에 남긴다. [공개 회귀 테스트](https://github.com/milind-soni/OpenMausBot/blob/v0.1.199/server/registry-c1-history.test.ts#L167-L248)는 잘못된 행을 복구한 뒤 SQLite를 지우고 다시 만들어도 차단이 남는 경우를 확인한다.

## 한계

[이번 릴리스](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.199)는 전환에 앞선 검증 단계다. SQLite가 기존 폴더의 기준이 됐거나, 실제 환경에서 모든 작업 폴더가 전환 기준을 만족했다는 뜻은 아니다. 대화 목록 일치는 외부 도구 호출이나 메시지 전달이 복구된다는 보장도 아니다.

## 검증 아이디어

시각이 같은 대화 두 개를 두 저장소에 넣고, ID와 행 수는 그대로 둔 채 보조 저장소의 정렬 순서만 바꾼다. 원본이 더 최신이라 아직 따라잡지 못한 경우와, 같은 버전을 반영했다고 주장하지만 목록이 다른 경우를 따로 검사한다. 후자에서 복구가 성공하더라도 **복구 전 불일치 기록과 자동 전환 차단이 유지되는지** 확인한다.

## 기록

- **발행**: 2026-12-08, OpenMausBot v0.1.199.
- **수집**: 2026-12-10 KST. Assess / 읽기 전.
- **검증 범위**: 공개 릴리스, PR과 태그의 코드·테스트를 읽었다. 앱 설치나 저장소 전환은 실행하지 않았다.
