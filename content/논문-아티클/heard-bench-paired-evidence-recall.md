---
title: "heard-bench: 질문 언어만 바꿔 근거 검색 비교하기"
source: https://huggingface.co/datasets/chanyoungkim/heard-bench
type: technical-note
category: 논문-아티클
tags: [memory, evaluation, retrieval, multilingual, technology-radar]
researched: 2026-11-30
radar_quadrant: Techniques
radar_ring: Assess
reading_status: unread
---

# heard-bench: 질문 언어만 바꿔 근거 검색 비교하기

**같은 영어 대화 기록에 한국어로 질문하면 필요한 근거를 얼마나 놓칠까?** heard-bench 공개 결과를 근거 ID로 다시 집계했더니, 정답 근거가 하나라도 상위 5개에 든 경우가 영어 질문 68/80, 한국어 번역 질문 53/80이었다.

## 동작

[데이터 카드](https://huggingface.co/datasets/chanyoungkim/heard-bench#tracks)의 영어 트랙과 한국어 번역 트랙은 각 100문항이다. 두 트랙은 같은 영어 기록과 같은 정답 근거 세션 ID를 쓴다. 한국어 원문 기록을 쓰는 별도 트랙은 이 비교에 포함하지 않았다.

v0.2 [공개 결과](https://github.com/cykim05/heard/blob/8d96740d6603d0cfd15447985d51698a6d966dfb/experiments/20260426_1242_v0.2_sweep_merged/results.jsonl)의 검색 ID를 [공개 정답 라벨](https://huggingface.co/datasets/chanyoungkim/heard-bench/tree/main/data)과 연결했다. 같은 문항의 검색 순서가 11개 답변 모델과 두 답변 정책에서 동일해 문항당 한 번만 셌다. 답이 있는 80쌍에서 **모든** 근거 세션이 상위 5개에 든 경우는 영어 49/80, 한국어 번역 37/80이었다.

## 한계

두 트랙에는 답변 채점용 토큰 목록이 비어 있다. v0.2 [평가 코드](https://github.com/cykim05/heard/blob/8d96740d6603d0cfd15447985d51698a6d966dfb/src/eval/runner.py#L186-L197)는 이 경우 답이 있는 문항을 실패로 처리한다. 그 답변 통과율을 검색 성능이나 언어별 답변 품질로 읽으면 안 된다.

위 숫자는 원 저자의 검색기와 공개 번역 문항에 한정된다. 번역 표현의 영향, 다른 검색기에서의 결과, 한국어 기록에 영어로 질문하는 반대 방향은 검증하지 않았다.

## 검증 아이디어

기록을 한 번만 색인하고 두 언어의 질문을 같은 색인에 넣는다. 상위 5개에서 근거가 하나라도 있는 비율과 필요한 근거를 모두 찾은 비율을 따로 센다. 정답이 없는 문항은 후보를 얼마나 노출하는지 별도로 기록하고, 답변이 적절히 보류됐는지는 생성 단계에서 따로 평가한다.

## 기록

- **원본 실행 기록**: 2026-04-26 v0.2 실험 폴더. 데이터는 [Chanyoung Kim, heard-bench, CC BY 4.0](https://huggingface.co/datasets/chanyoungkim/heard-bench#license).
- **수집**: 2026-11-30 KST. Assess / 읽기 전.
- **검증 범위**: 공개 파일의 두 트랙과 순위 ID를 대조해 재집계했다. 모델 호출이나 검색 재실행은 하지 않았다.
