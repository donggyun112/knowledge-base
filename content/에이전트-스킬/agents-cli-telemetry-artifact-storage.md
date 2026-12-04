---
title: "Google Agents CLI: 트레이스에 본문이 없어도 프롬프트는 남을 수 있다"
type: research-note
tags: [technology-radar]
source: https://google.github.io/agents-cli/guide/observability/cloud-trace/
researched: 2026-12-04
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# Google Agents CLI: 트레이스에 본문이 없어도 프롬프트는 남을 수 있다

Google Agents CLI로 Terraform 배포를 구성하면 트레이스에서 본문을 꺼도 별도 경로에서 프롬프트와 응답 전문을 저장할 수 있다. 반대로 그 업로드를 끄려다 같은 저장소를 쓰는 결과 파일까지 메모리로 돌아갈 수 있어, 로그와 파일 보존을 따로 확인할 만하다.

## 어떻게 동작하나

[1.17.0](https://pypi.org/project/google-agents-cli/1.17.0/)의 새 ADK Python Cloud Run·GKE 템플릿은 별도 지정이 없으면 `OTEL_TRACES_SAMPLER=always_on`을 설정한다. 이는 어떤 요청을 추적할지 정하는 설정이지, 프롬프트 전문을 어디에 저장할지를 정하는 설정은 아니다. [샘플링 문서](https://google.github.io/agents-cli/guide/observability/cloud-trace/#how-do-i-change-which-requests-are-traced)

[공식 관측 문서](https://google.github.io/agents-cli/guide/observability/)에 따르면 Terraform으로 구성한 ADK Python·Claude Agent SDK 템플릿은 트레이스와 Cloud Logging 이벤트에 본문을 넣지 않는 설정과 별개로, GCS에 모델 입출력 전문을 올리고 BigQuery의 completions에서 조회할 수 있게 한다. 업로드 변수와 버킷이 없는 배포에는 이 설명이 그대로 적용되지 않는다.

## 어디까지 적용되나

[공식 중지 절차](https://google.github.io/agents-cli/guide/observability/cloud-trace/#how-do-i-disable-prompt-response-logging-in-deployments)에서 `LOGS_BUCKET_NAME`을 제거하면, 이를 파일 저장에도 쓰는 ADK Python 템플릿은 결과 파일을 메모리에 저장한다. 파일 보존과 실행 재개는 별개다. 또한 Cloud Run·GKE와 기존 Agent Runtime의 환경 변수 변경 절차는 다르며, 이 문서로 기존 배포의 설정이나 보존 상태를 알 수는 없다.

## 다음 검증

합성 프롬프트에 테스트 표식을 하나 넣고 결과 파일을 만든다. 업로드 설정을 변경한 뒤 트레이스, Cloud Logging, GCS·BigQuery에서 표식이 남는지 각각 본다. 작업 프로세스를 다시 시작해 결과 파일도 읽을 수 있는지 별도로 확인한다.

## 자료와 확인 범위

- 발행: [google-agents-cli 1.17.0](https://pypi.org/project/google-agents-cli/1.17.0/), 2026-12-02. [공식 릴리스 노트](https://github.com/google/agents-cli/blob/main/RELEASE_NOTES.md#1170---2026-12-02)와 관측 문서 비교.
- 수집: 2026-12-04 KST. 공개 문서를 검토했다. 배포·모델 호출·재시작 실험은 하지 않았다.
