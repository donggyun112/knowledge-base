---
title: I Am Not Skydive — Real-time Computer Use Agent
source: https://github.com/donggyun112/iamnotskydive
type: research
category: 에이전트-스킬
tags: [research, computer-use, gui-agent, real-time, skydive, agent-runtime]
researched: 2026-12-26
---

# I Am Not Skydive — Real-time Computer Use Agent

**I Am Not Skydive (iamnotskydive)**는 범용 비전 언어 모델을 사용해 실시간 GUI 제어의 동작 특성을 재현하는 연구 프로젝트다. 이전 입력의 실행이 끝나기 전에도 관측을 이어가고, 새 관측에 기반한 판단과 실행 중인 명령을 어떻게 조율할지 실험한다.

[GitHub 소스 및 실행 방법](https://github.com/donggyun112/iamnotskydive)

## 관측, 판단, 실행의 시간축 분리

화면을 꾸준히 캡처하는 것과 새 화면으로 판단을 시작하는 것, 이전 명령을 실행하는 것은 서로 다른 일이다. 기존 명령의 실행 결과를 기다린 뒤 다음 추론을 시작하는 방식에서는 화면이 계속 변하는 동안 이전 관측에 기반한 행동이 낡을 수 있다.

기본 실행 경로는 화면 상태에 따라 추론 빈도와 동시성을 바꾼다. 정적인 화면에서는 최근 관측 최대 6개를 사용해 한 번에 하나씩 추론하고, 지속적으로 변화하는 화면에서는 최근 관측 2개를 사용하며 최소 요청 간격 250ms, 최대 동시 추론 4개를 허용한다. 이동 요청은 새 화면을 근거로 했는지와 실행 중 상태를 검사해 조정한다. 마우스 버튼이 이미 눌렸거나 입력 사이에 의존관계가 있으면 같은 조건으로 이동을 교체할 수 없다.

- [기본 실행 설정](https://github.com/donggyun112/iamnotskydive/blob/ba5e8308f307c09a8ef5ab067e5cd3d9301bcc91/launch.py)
- [화면에 따른 추론 주기](https://github.com/donggyun112/iamnotskydive/blob/ba5e8308f307c09a8ef5ab067e5cd3d9301bcc91/versions/1206/code/pace.py)
- [관측 기준 이동 우선순위와 입력 상태 처리](https://github.com/donggyun112/iamnotskydive/blob/ba5e8308f307c09a8ef5ab067e5cd3d9301bcc91/versions/1206/code/incremental.py)

## 공개 실험 기록

저장소 README의 Terra 기본 경로 실험에는 Pong 8/8, Sudoku 10초, 1.2초마다 바뀌는 표적 클릭 34/48, 외부 Breakout 5판 합계 85/100(판마다 12~23개), 집 그리기 12초가 보고돼 있다. [공개 결과와 실행 옵션](https://github.com/donggyun112/iamnotskydive/blob/ba5e8308f307c09a8ef5ab067e5cd3d9301bcc91/README.md)

이 수치는 제한된 횟수의 해당 프로젝트 실험 결과다. 외부 Breakout의 점수는 레벨 완료율이 아니며, 다른 프로젝트와 같은 환경에서 측정한 성능 비교로 해석하지 않는다.

## 검증 범위와 다음 실험

- 이 프로젝트는 공식 Skydive 구현체가 아니다. 동일한 내부 모델 구조나 같은 추론 요청의 실시간 영상 삽입을 입증하지 않는다.
- 실제 속도 평가에는 모델 응답 완료 시각뿐 아니라 관측 시각, 명령 실행 시작 시각, 화면에 나타난 결과의 시각을 각각 기록해야 한다.
- 이동 표적의 위치를 실행 중 바꿔 첫 버튼 누름을 추적하면, 낡은 위치를 클릭했는지와 실행 중 경로를 갱신했는지를 나눠 평가할 수 있다.

2026-12-26 KST 기준 공개 저장소 커밋 [ba5e8308](https://github.com/donggyun112/iamnotskydive/commit/ba5e8308f307c09a8ef5ab067e5cd3d9301bcc91) 및 공개 README 정적 검토. 이 글을 작성하면서 추가 모델 호출이나 새 과제 성능 실험을 진행하지 않았다.
