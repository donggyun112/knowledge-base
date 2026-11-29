---
title: "LangGraph 메시지 ID: 저장할 때 한 번 정하기"
source: https://github.com/langchain-ai/langgraph/pull/9772
type: technical-note
category: 에이전트-스킬
tags: [agents, langgraph, runtime, checkpoint, technology-radar]
researched: 2026-11-30
radar_quadrant: Languages and frameworks
radar_ring: Assess
reading_status: unread
---

# LangGraph 메시지 ID: 저장할 때 한 번 정하기

**같은 메시지를 복구할 때 ID가 바뀌면 화면은 새 메시지로 처리할 수 있다.** LangGraph는 저장 전에 ID를 부여해 실시간 갱신과 복구된 상태를 같은 ID로 연결한다.

## 동작

기존에는 일부 메시지에 ID가 없는 채로 쓰기가 저장됐다. 리듀서가 상태를 계산할 때 ID를 만들어도 원래 기록은 그대로여서, 그 기록을 다시 적용하면 새 ID가 생길 수 있었다. 변경 후에는 관련 쓰기와 StateGraph 입력이 저장 전에 ID를 갖는다. [Python PR #9772](https://github.com/langchain-ai/langgraph/pull/9772)

병합본에는 세 경계를 따로 확인하는 테스트가 있다. [스트림 ID와 상태 ID](https://github.com/langchain-ai/langgraph/blob/f96105368f9e9385d4c9e38bffaa457aba17f095/libs/langgraph/tests/test_delta_channel_id_stability.py#L360-L392), [첫 체크포인트 재생과 입력 ID](https://github.com/langchain-ai/langgraph/blob/f96105368f9e9385d4c9e38bffaa457aba17f095/libs/langgraph/tests/test_delta_channel_id_stability.py#L466-L488), [중단 시 저장된 쓰기와 재개 후 ID](https://github.com/langchain-ai/langgraph/blob/f96105368f9e9385d4c9e38bffaa457aba17f095/libs/langgraph/tests/test_delta_channel_id_stability.py#L672-L697)다.

## 한계

Python 입력 ID는 저장한 UUID4다. 실행 ID만으로 별도 클라이언트가 똑같은 ID를 계산할 수 있다는 뜻은 아니다. 이 변경만으로 기존 기록의 ID 보정이나 외부 도구 호출의 중복 방지가 보장되지는 않는다. [변경 설명](https://github.com/langchain-ai/langgraph/pull/9772)

## 검증 아이디어

ID 없는 메시지를 스트림으로 한 번 받고, 같은 실행을 중단했다가 재개한다. 스트림, 중단 시점의 저장된 쓰기, 재개된 상태의 ID가 같은지 확인하고, 두 경로로 받은 메시지를 합쳤을 때 화면 행이 하나인지 확인한다.

## 기록

- **병합**: 2026-11-24 UTC. 수집 당시 [PyPI 1.2.24](https://pypi.org/project/langgraph/1.2.24/)는 2026-11-20 공개본으로 병합보다 앞선다.
- **수집**: 2026-11-30 KST. Assess / 읽기 전.
- **검증 범위**: 병합 PR과 고정 커밋의 테스트 코드를 확인했다. 테스트는 재실행하지 않았다.
