---
title: "RHWP: PDF에서 빠진 쪽과 OCR이 필요한 쪽은 다르다"
type: research-note
tags: [technology-radar]
source: https://github.com/edwardkim/rhwp/pull/9741
researched: 2026-12-04
radar_quadrant: Tools
radar_ring: Assess
reading_status: unread
---

# RHWP: PDF에서 빠진 쪽과 OCR이 필요한 쪽은 다르다

RHWP의 SVG 호환 PDF 내보내기는 일부 쪽이 빠지면 부분 PDF와 원본 쪽 매핑을 남기고 실패로 종료한다. 문서 수집기에서 다시 렌더링할 쪽과 OCR로 읽을 쪽을 나누고, 인용이 잘못된 원본 쪽을 가리키지 않게 하는 데 쓸 만하다.

## 어떻게 동작하나

[SVG 호환 내보내기 #9741](https://github.com/edwardkim/rhwp/pull/9741)의 CLI JSON은 요청 쪽 수와 실제 출력 쪽 수, 원본과 출력의 대응을 구분한다. 예를 들어 원본 10–12쪽 중 11쪽이 빠졌다면 출력 PDF의 두 번째 쪽은 원본 12쪽이다. 파일이 생성됐다는 사실이나 출력 순번만으로는 원본 쪽을 알 수 없다.

[Native Direct PDF #9761](https://github.com/edwardkim/rhwp/pull/9761)는 실패 시 원본 쪽과 실패 단계를 반환하지만 새 PDF는 만들지 않는다. 일부 실패에 대해서는 SVG 호환 경로를 제안한다. 두 경로의 JSON 쪽 인덱스는 0부터 시작하므로 사용자에게 보여 주는 쪽 번호와 구분한다.

## 어디까지 확인됐나

[기여자 검증](https://github.com/edwardkim/rhwp/issues/9712#issuecomment-7367909297)은 SVG 쪽 누락과 결과 매핑을 재현했다. 별도의 [Native PDF 수정 #9787](https://github.com/edwardkim/rhwp/pull/9787)에서는 383쪽 편람의 전체 쪽 수와 순서를 확인했고, 문제가 된 두 쪽을 한컴 Print PDF와 대조했다. 쪽 수, 모양, 텍스트 추출 품질은 서로 다른 검사다. 이 결과는 OCR이나 검색 품질이 개선됐다는 근거는 아니다.

## 다음 검증

세 쪽짜리 합성 문서에서 한 쪽은 렌더링 실패, 다른 한 쪽은 보이지만 텍스트가 추출되지 않게 구성한다. 첫 쪽은 대체 렌더링, 두 번째는 OCR로 보내는지 확인한다. 마지막으로 변환 결과가 아닌 원본 쪽 번호로 인용되는지, 빠진 쪽 때문에 답을 모르는 경우를 실제로 근거가 없는 경우와 분리하는지 검사한다.

## 자료와 확인 범위

- 발행·갱신: [완료 이슈 #9712](https://github.com/edwardkim/rhwp/issues/9712), 2026-12-03. [devel 고정 커밋](https://github.com/edwardkim/rhwp/commit/8b39630b9bddca193c35237e8383da342cc60056)에 반영된 작업이며, 수집 시점의 [최신 릴리스](https://github.com/edwardkim/rhwp/releases/latest)는 v0.9.1이다.
- 수집: 2026-12-04 KST. 공개 PR과 기여자 검증 보고를 읽었다. 변환·OCR·검색을 직접 재현하지 않았다.
