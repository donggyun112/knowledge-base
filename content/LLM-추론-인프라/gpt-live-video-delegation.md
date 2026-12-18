---
title: "GPT-Live-1.2: 실시간 영상과 위임된 작업은 어디서 갈리나"
type: research-note
tags: [technology-radar]
source: https://openai.com/index/introducing-gpt-live-1-2/
researched: 2026-12-19
radar_quadrant: Platforms
radar_ring: Assess
reading_status: unread
---

# GPT-Live-1.2: 실시간 영상과 위임된 작업은 어디서 갈리나

GPT-Live-1.2는 말하는 중에도 화면을 볼 수 있지만, 위임받은 백엔드에는 같은 영상 스트림이 이어지지 않는다. 영상의 새 정보가 **누구의 다음 판단에 반영되는지**를 나눠 설계할 때 참고할 만하다.

## 어떻게 동작하나

Live 모델은 같은 WebRTC 연결에서 음성과 영상을 받는다. 말하는 중에도 영상 입력을 처리하며, 발화가 없어도 지시에서 정한 시각적 사건을 보고 작업을 위임할 수 있다. [출시 글](https://openai.com/index/introducing-gpt-live-1-2/#native-full-duplex-video) · [위임 가이드](https://developers.openai.com/api/docs/guides/live-delegation#add-images-and-visual-context)

Responses 위임에는 한 건당 카메라에서 뽑은 **최대 8장**이 넘어갈 수 있다. 그 작업 안의 도구 호출과 후속 처리에서 해당 이미지를 쓸 수 있지만, 백엔드가 영상 트랙을 구독하는 것은 아니다. 클라이언트 위임에서는 프레임이 자동 전달되지 않으므로 앱이 필요한 이미지를 보낸다. [시각 정보 전달 규칙](https://developers.openai.com/api/docs/guides/live-delegation#add-images-and-visual-context)

## 한계

Live 모델에 지시를 추가해도 이미 진행 중인 Responses 작업이 취소되거나 백엔드 지시가 바뀌지는 않는다. 화면이 변한 뒤 아직 적용되지 않은 동작을 멈춰야 한다면, 앱이 대기 중인 동작과 이미 적용된 동작을 구분하고 취소 여부를 따로 다루는 편이 안전하다. [Live 스티어링 규칙](https://developers.openai.com/api/docs/guides/live-delegation#steer-the-live-conversation-from-your-application)

공개 문서는 같은 모델 응답의 생성 도중 어떤 프레임이 반영되는지, 새 프레임이 기존 실행 명령을 고칠 수 있는지까지 보장하지 않는다. Skydive의 내부 구조나 실행 성능에 대한 증거도 아니다.

## 다음에 검증할 것

외부 효과가 없는 테스트에서 긴 모의 동작을 시작한 뒤 화면에 새 시각 신호를 띄운다. 동일한 입력으로 Live 쪽 반응 시각, 백엔드가 받은 이미지, 대기 동작의 취소 시각을 따로 기록한다. 새 신호를 알아차린 경우와, 그 신호가 실제로 아직 안 나간 동작을 바꾼 경우를 구분한다.

## 자료 정보

- **원문**: [Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/)
- **발행**: 2026-12-18 · [API 변경 기록](https://developers.openai.com/api/docs/changelog)
- **수집**: 2026-12-19 KST · Platforms / Assess · 읽기 전
- **검증**: 공식 발표와 API 문서를 대조했다. API 호출이나 동작 실험은 하지 않았다.
