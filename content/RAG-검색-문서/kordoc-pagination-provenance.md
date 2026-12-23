---
title: "Kordoc: 글이 같아도 인용하는 페이지는 달라질 수 있다"
type: research-note
tags: [technology-radar, rag, document-parsing, provenance]
source: https://github.com/chrisryugj/kordoc/releases/tag/v4.26.4
researched: 2026-12-23
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# Kordoc: 글이 같아도 인용하는 페이지는 달라질 수 있다

Kordoc v4.26.4는 조판 캐시가 없는 한글 문서의 기본 쪽 계산을 변경했다. 추출한 글이 그대로더라도 검색 근거의 쪽 번호나 페이지 필터 결과는 달라질 수 있다.

## 동작

[릴리스 v4.26.4](https://github.com/chrisryugj/kordoc/releases/tag/v4.26.4)에 따르면 기존 기본값은 구역 단위 근사였고, 새 기본값은 줄 배치를 재계산하는 reflow다. 조판 캐시가 없어 이 변경을 적용한 문서 950건과 그 외 쪽 정보가 변한 32건이 보고됐다. 전체 6,556건에서 Markdown은 변하지 않았다.

| 업스트림 비교 항목 | v4.26.3 | v4.26.4 |
| --- | ---: | ---: |
| 캐시 없는 177건 중 Hancom PDF와 전체 쪽 수 일치 | 88 | 168 |
| 파싱 시간 중앙값 | 0.04초 | 0.09초 |

이 수치는 프로젝트가 공개한 결과로, 개별 셀의 인용 위치 정확도나 검색 성능은 아니다. `reflowPages: false`로 기존 근사 선택을 유지할 수 있으나 다른 페이지 계산 수정까지 되돌아가지는 않는다.

## 한계

[태그 사용법](https://github.com/chrisryugj/kordoc/blob/v4.26.4/docs/usage.md)은 `metadata.pageMode`에 계산 방식을 표시한다. 기본 reflow는 크기 한계와 타임아웃이 있고 경고 없이 reflow 모드로 표시되는 경우도 있다. 어떤 페이지가 존재한다는 사실만으로 그 위치가 검증된 것은 아니다.

행별 `rowPages`는 일반 `parse()`의 후처리로 요청할 수 있다. 포맷 전용 함수는 이를 적용하지 않고, 중첩표나 근사 위치에는 직접 검증된 행 위치가 보장되지 않는다. 페이지 위치가 바뀌더라도 최종 임베딩 입력과 모델이 같다면 벡터를 재사용할 여지가 있다. 반면 새 페이지 분할로 청크나 제목·행 문맥이 달라지면 입력을 다시 비교해야 한다.

## 다음 검증

동일한 바이트의 공개 HWP/HWPX 문서와 실제 Hancom 출력 PDF를 기준으로 현재 배포 버전, v4.26.4 reflow off, v4.26.4 기본값을 비교한다. 원문 행·헤더·단위·쪽 위치와 최종 임베딩 문자열 해시를 별도로 검사한다. 벡터가 재사용되어도 옛 페이지 인용은 갱신하고, 실제 위치를 확인하지 못한 행은 미확인으로 기록한다.

## 자료와 확인 범위

- [v4.26.4 릴리스](https://github.com/chrisryugj/kordoc/releases/tag/v4.26.4): 2026-12-22 공개. [옵션 문서](https://github.com/chrisryugj/kordoc/blob/v4.26.4/docs/usage.md).
- 수집: 2026-12-23 KST. 공개 자료만 대조했으며 파서 비교나 재색인은 실행하지 않았다.
