---
title: 샌드박스 상태 복구 — 디스크·메모리·외부 효과의 경계
source: https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview
type: guide
category: LLM-추론-인프라
tags: [research, sandbox, persistence, runtime, technology-radar]
researched: 2026-11-29
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# 샌드박스 상태 복구 — 디스크·메모리·외부 효과의 경계

**샌드박스에서 파일을 되살렸다고 해서 실행 중이던 코드나 외부 작업까지 복구된 건 아니다.** 복구 요구사항을 파일, 프로세스, 외부 작업으로 나누면 어떤 스냅샷을 써야 할지 보인다.

## 무엇이 남나

| 방식 | 문서상 보존 범위 |
| --- | --- |
| Azure 샌드박스 디스크 모드 | 디스크만 보존한다. |
| Azure 샌드박스 메모리 모드 | 디스크와 메모리를 보존해 프로세스를 이어갈 수 있다. Dynamic Sessions와는 별개다. |
| Docker 샌드박스 로컬 템플릿 | 컨테이너 파일시스템으로 새 환경의 기반을 만든다. 호스트 마운트와 `/var/lib/docker`는 빠진다. 같은 샌드박스를 중지했다 켜는 것과 다르다. |

[Azure 보존 모드](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview#lifecycle-states) · [Docker 템플릿](https://docs.docker.com/ai/sandboxes/usage/#saving-a-sandbox-as-a-template)

## 무엇을 별도로 확인하나

메모리를 되살려도 외부 연결이 살아 있는지, 이전 요청이 성공했는지는 별도로 확인해야 한다. Docker 템플릿을 공유한다면 게스트 파일에 저장한 인증정보도 함께 들어갈 수 있다는 점에 주의한다.

**검증 아이디어:** 게스트 파일, 호스트 마운트 파일, 메모리에만 있는 카운터, 외부 가짜 저장소의 성공 기록을 각각 만든다. 재개하거나 템플릿에서 새로 시작한 뒤 네 가지를 따로 검사한다.

## 출처와 검증 범위

- **원문**: [공개 1차 자료](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview)
- **발행·수정일**: Microsoft Learn 개요 최종 수정일 2026-11-10. Docker 사용 문서는 수정일 미표기.
- **수집일**: 2026-11-29 KST
- **상태**: Platforms / Assess · 읽기 전
- **검증 범위**: 공개 1차 자료 정적 검토. 실행 실험은 하지 않았다.
