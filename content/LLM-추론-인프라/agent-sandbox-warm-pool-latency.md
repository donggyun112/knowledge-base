---
title: "Kubernetes Agent Sandbox: 충돌이 줄어도 지속 부하는 느려질 수 있다"
source: https://github.com/kubernetes-sigs/agent-sandbox/blob/v1.0.14/docs/performance-tuning.md
type: guide
category: LLM-추론-인프라
tags: [research, sandbox, kubernetes, performance, technology-radar]
researched: 2026-12-13
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# Kubernetes Agent Sandbox: 충돌이 줄어도 지속 부하는 느려질 수 있다

**샌드박스 할당 중 API 쓰기 충돌을 줄였더니, 요청이 계속 들어올 때 오히려 더 오래 기다렸다.** 미리 띄운 샌드박스의 성능을 평가할 때 순간 부하와 지속 부하를 따로 봐야 하는 사례다.

## 어떻게 동작하나

웜 풀은 샌드박스를 미리 띄워 놓고, 요청이 들어오면 그중 하나를 배정한다. 다만 요청마다 환경 변수나 볼륨 템플릿을 지정하면, 풀에 준비된 샌드박스가 있어도 새로 띄운다. 추가 Pod 메타데이터만 붙이는 경우는 다르다. [웜 풀 배정 조건](https://github.com/kubernetes-sigs/agent-sandbox/blob/v1.0.14/docs/performance-tuning.md#before-tuning-confirm-warm-adoption-applies)

## 무엇이 좋아지고 나빠졌나

[공개 A/B 벤치마크](https://github.com/kubernetes-sigs/agent-sandbox/blob/v1.0.14/docs/performance-tuning.md#pr-level-benchmark--write-behind-window)는 12노드 kops 클러스터에서 즉시 쓰기와 250ms 동안 쓰기를 모으는 설정을 비교했다.

| 지표 | 즉시 쓰기 | 250ms 모아서 쓰기 |
| --- | ---: | ---: |
| 순간 부하 300건, 중앙값 | 1,465ms | 1,271ms |
| 지속 부하 초당 평균 45건 × 60초, p90 | 680ms | 1,027ms |
| API 쓰기 충돌(409) | 5,447건 | 3,077건 |
| 성공한 Pod PATCH | 2,953건 | 2,997건 |

충돌은 줄었지만 성공한 PATCH는 줄지 않았다. 이 결과만으로 총비용 절감이나 다른 클러스터의 성능을 추정할 수 없다. 또 [공식 시작 지연 정의](https://agent-sandbox.sigs.k8s.io/docs/performance-assessment/#sandboxclaim-startup-latency)의 끝점은 요청이 `Ready`가 된 시점이다. 첫 명령이 성공하거나 결과가 저장되는 시점이 아니다.

## 어떻게 검증할까

두 설정 모두 같은 이미지, 워커 수, 자원 한도, 명령을 사용하고 같은 시각에 요청을 넣는다. 순간 부하와 지속 부하를 분리하고, 웜 배정이 가능한 요청과 실제 웜·콜드 배정을 따로 집계한다.

요청 접수 → Ready → 올바른 작업 공간에서 첫 명령 성공 → 결과 저장을 각각 기록한다. 성공 건의 p95 옆에 **전체 요청 중 제한 시간 안에 첫 명령까지 성공한 비율**도 적는다. 콜드 스타트 실패가 지연 통계에서 통째로 빠지는 일을 막을 수 있다.

## 출처와 검증 범위

- **원문**: [Kubernetes SIG Agent Sandbox 성능 튜닝 가이드 v1.0.14](https://github.com/kubernetes-sigs/agent-sandbox/blob/v1.0.14/docs/performance-tuning.md)
- **발행일**: [v1.0.14 릴리스](https://github.com/kubernetes-sigs/agent-sandbox/releases/tag/v1.0.14) 2026-12-10 UTC. 벤치마크 작성일은 별도 미표기.
- **수집일**: 2026-12-13 KST
- **상태**: Platforms / Assess · 읽기 전
- **검증 범위**: 공개 태그 문서와 측정 정의 검토. 클러스터에서 재현하지 않았다.
