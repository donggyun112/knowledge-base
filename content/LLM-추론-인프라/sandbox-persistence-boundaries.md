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

- **원문**: [공개 1차 자료](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview)
- **발행·수정일**: Microsoft Learn 개요 최종 수정일 2026-11-10. Docker 사용 문서는 수정일 미표기.
- **수집일**: 2026-11-29 KST
- **상태**: Platforms / Assess · 읽기 전
- **검증 범위**: 공개 1차 자료 정적 검토. 실행 실험은 하지 않았다.

## 산출물이 아니라 복구할 상태를 먼저 고른다

| 경로 | 문서에 명시된 보존 범위 |
| --- | --- |
| Azure Container Apps Sandboxes, 디스크 모드 | 중단 시 디스크만 보존한다. 프로세스 메모리를 복원하는 모드가 아니다. |
| Azure Container Apps Sandboxes, 메모리 모드 | 디스크와 메모리를 스냅샷으로 보존해 프로세스 상태까지 재개하는 경로다. 별도 제품인 Dynamic Sessions와 구분한다. |
| Docker Sandboxes, 로컬 템플릿 | 컨테이너 파일시스템에서 새 샌드박스의 기반 이미지를 만든다. 호스트 작업공간 등 마운트와 `/var/lib/docker` 저장소는 포함하지 않는다. 같은 샌드박스의 stop/start에서 보존되는 항목과는 다르다. |

[Azure 수명주기와 모드](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview#lifecycle-states) · [Docker 보존 범위와 템플릿](https://docs.docker.com/ai/sandboxes/usage/#saving-a-sandbox-as-a-template)

## 재개와 작업 완료는 별개다

디스크 복구를 확인해도 실행 중이던 프로세스가 그대로 있는지는 알 수 없다. 메모리까지 복원해도 외부 연결이 살아 있거나 외부 요청의 성공 여부가 확인됐다는 의미는 아니다. 운영 설계에서는 게스트 파일, 외부 마운트, 실행 중 프로세스, 외부 효과의 영수증 각각에 복구 책임을 지정한다. Docker 템플릿의 경우 게스트 파일에 평문으로 둔 인증정보도 함께 들어갈 수 있다고 문서가 경고한다. 템플릿 배포 전에 저장 범위를 확인해야 한다.

## 작은 검증 제안

게스트에만 쓴 표식과 호스트 마운트에 쓴 표식을 분리한다. 파일에 저장하지 않는 프로세스 카운터도 둔다. 마지막으로 샌드박스 외부의 가짜 저장소에 요청 ID와 성공 영수증을 남기고, 응답만 잃는 경우를 만든다. 디스크 재개, 메모리 재개, 템플릿으로 새 인스턴스 생성 각각에서 무엇이 남는지 따로 기록한다. 네트워크 연결이나 효과 재시도는 별도 항목으로 검사한다.
