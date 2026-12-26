---
title: 기술 레이더
type: radar
tags: [technology-radar]
researched: 2026-12-26
---

# 기술 레이더

최근 수집한 기술 글부터 살펴보세요. 읽음은 브라우저에 저장되며, 아래 채택 단계나 공개 기록은 바뀌지 않습니다.

[[TECHNOLOGY-RADAR|운영 기준과 단계 정의]] · [지식베이스 홈](../)

## 최근 수집

수집일은 한국 시간 기준입니다.

| 수집일 | 자료 | 살펴볼 점 |
| --- | --- | --- |
| 2026-12-26 | [Pydantic 샌드박스 생성 복구](../에이전트-스킬/pydantic-sandbox-create-recovery) | 생성 성공 후 참조 저장 전 중단하면 새 워커가 같은 자원을 찾는가? |
| 2026-12-26 | [ADK 입력 대기와 병렬 호출](../에이전트-스킬/adk-pause-parallel-tool-results) | 다른 호출의 결과를 보존하면서 승인 요청을 제때 표시하는가? |
| 2026-12-26 | [MERIT 메모리와 행동 충돌](../논문-아티클/merit-memory-action-conflict) | 같은 근거를 전달했을 때 실제 도구가 현재 값을 사용하는가? |
| 2026-12-25 | [DocLayout 근거 전달](../RAG-검색-문서/doclayout-evidence-delivery) | 찾은 근거 가운데 실제 모델 입력에 남은 근거를 별도 측정하는가? |
| 2026-12-25 | [Pydantic 도구 철회와 재생](../에이전트-스킬/pydantic-tool-withdrawal-replay) | 모델 목록에서 도구를 숨긴 뒤에도 이전 호출을 실제로 차단하는가? |
| 2026-12-24 | [DBOS 영속 재시도와 step ID](../에이전트-스킬/dbos-durable-retry-step-ids) | 재시도 상한만 변경한 뒤에도 기존 실행의 후속 step을 정확히 재생하는가? |
| 2026-12-24 | [RealtimeBench 행동 나이](../논문-아티클/realtimebench-action-age) | 같은 응답 지연에서도 실행 큐 대기에 따라 실제 적용과 오류가 달라지는가? |
| 2026-12-24 | [실행 출처 메모리의 근거 예산](../논문-아티클/provenance-memory-evidence-budget) | 동일한 후보와 예산에서 실제 전달된 원문 근거가 늘어나는가? |
| 2026-12-23 | [Claude 응답 재개와 도구 실행](../에이전트-스킬/claude-resumable-tool-dispatch) | 마지막 응답에 도구가 없어도 앞에서 완성된 호출을 한 번만 실행하는가? |
| 2026-12-23 | [Kordoc 쪽 번호와 인용](../RAG-검색-문서/kordoc-pagination-provenance) | 임베딩 입력이 동일해도 인용 위치를 다시 검증하는가? |
| 2026-12-23 | [Pydantic 백그라운드 도구 추적](../에이전트-스킬/pydantic-background-tool-telemetry) | 트레이스가 누락돼도 외부 작업과 저장된 결과의 판정이 유지되는가? |
| 2026-12-22 | [Pydantic 도구 실패 기록과 재생](../에이전트-스킬/pydantic-step-persistence-replay) | 이전 버전에서 실패가 기록된 실행을 새 버전에서도 재생할 수 있는가? |
| 2026-12-22 | [Yandex ATS 전송과 복구](../LLM-추론-인프라/yandex-ats-recovery-boundaries) | 복구 조건을 동일하게 맞춰도 전송 지연이 줄어드는가? |
| 2026-12-21 | [Pax 체크포인트 스티어링](../에이전트-스킬/pax-checkpoint-steering) | 같은 턴 수정, 턴 이후 후속 요청, 병렬 실행의 차이 |
| 2026-12-20 | [Pydantic AI 오래된 탭 검사](../에이전트-스킬/pydantic-ui-conversation-head) | 다른 분기를 보는 탭의 요청을 실행 전에 거절하는 조건 |
| 2026-12-19 | [GPT-Live-1.2 영상과 위임](../LLM-추론-인프라/gpt-live-video-delegation) | Live 영상과 위임 작업에 넘어가는 최대 8장의 차이 |
| 2026-12-18 | [Eidolon 데스크톱 분기](../LLM-추론-인프라/eidolon-desktop-fork) | 검증 전 실행은 격리된 복제본에만 적용 |
| 2026-12-17 | [비전 RAG 페이지 검색](../RAG-검색-문서/vision-first-rag-page-retrieval) | 맞는 페이지 검색과 정확한 표의 셀 인용을 따로 평가 |
| 2026-12-16 | [DeepSeek Responses와 대화 이력](../에이전트-스킬/deepseek-responses-stateless-history) | 응답 ID만 보내지 않고 이전 도구 결과를 함께 보내는지 확인 |
| 2026-12-15 | [ADK 평가 케이스 격리](../에이전트-스킬/adk-eval-case-isolation) | 실행 순서를 뒤집어 앞 케이스의 상태가 결과에 섞이는지 확인 |
| 2026-12-14 | [RAG 추가 검색의 이득과 손실](../RAG-검색-문서/selective-hybrid-evidence-gain) | 평균 적중률이 같아도 살린 질문과 놓친 질문을 각각 확인 |
| 2026-12-13 | [Kubernetes Agent Sandbox 웜 풀](../LLM-추론-인프라/agent-sandbox-warm-pool-latency) | 요청이 몰릴 때와 계속 들어올 때의 지연을 따로 비교 |
| 2026-12-12 | [Gemini Interactions 도구 검색](../에이전트-스킬/gemini-interactions-tool-retrieval) | 요청 크기, 검색 입력 토큰, 후속 턴 비용을 구분 |
| 2026-12-11 | [Claude Managed Agents 도구 승인](../에이전트-스킬/claude-managed-custom-tool-approval) | 호출별 승인과 앱의 최종 실행 판단을 구분 |
| 2026-12-10 | [OpenMausBot 저장소 비교](../에이전트-스킬/openmausbot-shadow-compare) | 복구 전에 JSON과 SQLite의 대화 내용·목록 순서를 비교 |
| 2026-12-09 | [AutoRAG 중복 파싱 경로 제거](../RAG-검색-문서/autorag-jikji-removal) | 벡터 검색을 유지하면서 별도 스캔·파싱 경로를 제거 |
| 2026-12-08 | [Kordoc 삭제 표와 검색 근거](../RAG-검색-문서/kordoc-tracked-deleted-tables) | 원본이 그대로여도 파서를 바꾸면 검색 근거가 달라짐 |
| 2026-12-07 | [Pydantic AI 한국어 도구 검색](../에이전트-스킬/pydantic-korean-tool-search-cache) | 한글 도구 발견과 Gemini의 검색 후 캐시 비용을 구분 |
| 2026-12-06 | [FreeHand 문맥 편집과 캐시](../논문-아티클/freehand-context-edit-cache) | 같은 로그를 줄여도 편집 위치에 따라 캐시 재계산 비용이 달라짐 |
| 2026-12-05 | [GraphRAG 입력 토큰 대조](../논문-아티클/graphrag-token-matched-baseline) | 원문을 더 넣은 일반 RAG를 대조군으로 두고 질문 유형별 차이 비교 |
| 2026-12-04 | [RHWP 부분 PDF와 원본 쪽](../RAG-검색-문서/rhwp-pdf-partial-page-map) | PDF 쪽 누락과 OCR 대상, 원본 쪽 인용을 구분 |
| 2026-12-04 | [Google Agents CLI 로그와 파일 보존](../에이전트-스킬/agents-cli-telemetry-artifact-storage) | 트레이스 본문, 별도 입출력 업로드, 결과 파일 저장을 구분 |
| 2026-12-03 | [Pydantic AI 스트림 거절 신호](../에이전트-스킬/pydantic-stream-rejection-boundary) | 거절된 초안과 재시도 답변을 이벤트로 구분 |
| 2026-12-03 | [DBOS 되감기와 실행 이력](../에이전트-스킬/dbos-rewind-attempt-stream) | 같은 워크플로 ID 아래 이전 출력과 재실행 출력이 함께 남음 |
| 2026-12-02 | [IndexRAG 원문 근거](../논문-아티클/indexrag-bridging-evidence) | 문서 연결문이 정답률을 높여도 원문 검색 재현율은 떨어질 수 있음 |
| 2026-12-02 | [OpenCode 프롬프트 접수](../에이전트-스킬/opencode-prompt-admission) | 같은 요청 ID를 한 번만 접수해도 동시 요청의 준비 훅은 여러 번 실행될 수 있음 |
| 2026-12-01 | [ADK A2A 응답 저장](../에이전트-스킬/adk-a2a-stream-session-finality) | 실시간 청크, 최종 이벤트, 새로 연 세션의 본문을 따로 확인 |
| 2026-12-01 | [공유 메모리의 검색 노출](../논문-아티클/shared-memory-view-exposure) | 답변에 비공개 사실이 없더라도 검색 단계에서 노출됐는지 별도 검사 |
| 2026-12-01 | [RHWP 셀별 승인과 저장](../RAG-검색-문서/rhwp-cell-approval-roundtrip) | 순서를 바꿔 승인한 셀과 거부한 셀을 저장된 HWPX에서 구분 |
| 2026-11-30 | [LangGraph 메시지 ID](../에이전트-스킬/langgraph-message-id-replay) | 실시간 갱신, 저장된 쓰기, 복구된 상태에서 메시지 ID 유지 |
| 2026-11-30 | [heard-bench 이중언어 검색](../논문-아티클/heard-bench-paired-evidence-recall) | 같은 영어 기록에서 영어·한국어 질문의 상위 5개 근거 검색 비교 |
| 2026-11-30 | [AutoRAG 파싱본 검색](../RAG-검색-문서/autorag-parsed-mirror-evidence) | 정확한 식별자 검색을 원본 페이지·섹션과 연결하고 후속 범위를 읽기 |
| 2026-11-29 | [Responses Tool Runner](../에이전트-스킬/responses-tool-runner-stream-dispatch) | 완성된 호출 항목, 전체 응답 검증, 실제 효과의 차이 |
| 2026-11-29 | [PerMem-Bench v2](../논문-아티클/permem-bench-retention-retrieval-qa) | 같은 사실과 체크포인트로 보존·검색·답변을 나누는 평가 |
| 2026-11-29 | [샌드박스 상태 복구](../LLM-추론-인프라/sandbox-persistence-boundaries) | 디스크 스냅샷, 메모리 재개와 템플릿의 보존 범위 |
| 2026-11-28 | [Pydantic AI Harness](../에이전트-스킬/pydantic-harness-instruction-authority) | 운영자 지시와 파일·MCP 데이터의 출처, 로드와 재생의 구분 |
| 2026-11-28 | [OpenSearch 하이브리드 필터](../RAG-검색-문서/opensearch-hybrid-fusion-filter-window) | 하위 쿼리 후보 윈도, 필터 위치, 두 번째 검색과 0점 기여 |
| 2026-11-28 | [Docling PDF 페이지 무결성](../RAG-검색-문서/docling-pdf-source-page-integrity) | Native 페이지 누락과 VLM 중첩 출처의 원본 번호 |
| 2026-11-27 | [LangGraph tools 스트림](../에이전트-스킬/langgraph-live-tool-events) | 큐 대기기, v2 공개 타입, 반환 전 소비 테스트 |
| 2026-11-27 | [NAVER Care AI](../RAG-검색-문서/naver-care-ai-current-evidence) | 과거 사례 후보, 현재 상태, 코드 판정의 구분 |
| 2026-11-26 | [Univer Worktree와 Compare](../에이전트-스킬/univer-worktree-review) | 문서 초안 격리, 구조화 diff, Unit별 반영과 XLSX 인도 검사 |
| 2026-11-25 | [Nod 요청–작업 연결](../에이전트-스킬/nod-task-source-message) | 원본 요청 ID, 작업별 수정·중단, 입력이 몰리는 회귀 테스트 |
| 2026-11-24 | [Safe Personal RSI](../에이전트-스킬/safe-personal-rsi-admission) | 현재 채택본 비교, 정상 승인 대조군, 독립 홀드아웃의 구분 |
| 2026-11-23 | [토스 SNAP](../LLM-추론-인프라/toss-snap-selective-routing) | 기존 LLM과의 일치율, 소형 모델 채택률, 폴백 비용의 구분 |
| 2026-11-22 | [Dify 도구 호출 ID](../에이전트-스킬/dify-tool-call-identity) | 청크 슬롯, 턴 간 이력 ID, 공급자 ID 복원의 구분 |
| 2026-11-21 | [MCP Skills](../에이전트-스킬/mcp-skills-lazy-loading) | 목록과 필요 시 파일 읽기, 출처 검증, 실행 승인의 구분 |
| 2026-11-20 | [OpenRouter 관리 키](../LLM-추론-인프라/openrouter-management-key-scopes) | 워크스페이스 범위·읽기 전용 권한·사용량 집계 범위의 구분 |
| 2026-11-19 | [한국어 표 OCR](../RAG-검색-문서/korean-table-ocr-routing) | 셀과 헤더 연결, 병합 격자, 불필요한 OCR 호출 분리 |
| 2026-11-18 | [큰 표의 QA](../RAG-검색-문서/table-qa-evidence-scope) | 하위 질의별 경로 선택과 집계 근거의 완전성 |
| 2026-11-17 | [Miroir](../논문-아티클/miroir-agent-evaluation) | 에피소드 리셋·DB 순변화·외부 효과·허용 범위 채점 |
| 2026-11-16 | [실행 중 지시 변경](../에이전트-스킬/steering-execution-boundaries) | 순차·병렬 도구의 입력 반영 경계와 후속 응답 추적 |
| 2026-11-15 | [A2A Python 클러스터](../에이전트-스킬/a2a-python-cluster-recovery) | 출시된 상태 공유와 미병합 lease 복구·실패 확정의 경계 |
| 2026-11-14 | [OpticalRAG](../RAG-검색-문서/opticalrag) | 시각 prefix와 전체 토큰·객관식 조건·CAP의 구분 |
| 2026-11-13 | [MCP Tasks](../에이전트-스킬/mcp-tasks-cancellation-contract) | 비동기 생성·완료와 도구 오류·취소 접수·TTL의 경계 |
| 2026-11-12 | [에이전트 평가 설계](../논문-아티클/agent-eval-outcomes-and-trials) | 상태 검사·trial 격리·pass@k와 pass^k의 구분 |
| 2026-11-11 | [재시도 예산과 지터](../에이전트-스킬/retry-budget-and-jitter) | 타임아웃 범위·재시도 책임·부하 증폭과 지터의 한계 |
| 2026-11-10 | [gVisor 보안 경계](../LLM-추론-인프라/gvisor-security-boundaries) | Sentry·호스트 경계와 테스트 명령의 파일 접근 기본값 |
| 2026-11-09 | [txtai](../RAG-검색-문서/txtai-search-workflows) | 유사도 후보와 SQL 결합·입력 접근 기본값·스트리밍 실행의 경계 |
| 2026-11-08 | [pgvector 필터 검색](../RAG-검색-문서/pgvector-filtered-ann) | 필터 후 후보 부족·반복 탐색·정렬과 recall·자원 상한의 구분 |
| 2026-11-07 | [A2A 작업 수명주기](../에이전트-스킬/a2a-task-lifecycle) | 종료 상태·현재 상태 스냅샷·선택적 멱등성의 구분 |
| 2026-11-06 | [Context as Infrastructure](../RAG-검색-문서/context-as-infrastructure) | 검색·읽기 표현·전처리 포함 총비용을 구분하는 검토 |
| 2026-11-05 | [LLM Architecture Gallery](../LLM-추론-인프라/llm-architecture-gallery) | 모델 구조·전체/활성 파라미터·KV 캐시 추정의 한계 |
| 2026-11-04 | [ParetoSaddler](../논문-아티클/paretosaddler) | 중간 후보 승격·최종 배포 선택·품질과 총비용의 분리 |
| 2026-11-04 | [DSH Superagent](../에이전트-스킬/dsh-superagent-prototype) | Ticket/Assignment·트랜잭션·영속 Effects·복구 경계 |
| 2026-11-03 | [멱등 API 재시도](../에이전트-스킬/idempotent-api-retries) | 요청 의도·원자성·의미상 동등한 응답·지연 요청 계약 |
| 2026-11-02 | [stack-diagram](../에이전트-스킬/stack-diagram) | HTML 단일 원본·좌표 설계·로고와 렌더링 신뢰 경계 |
| 2026-11-02 | [MCP 보안 경계](../에이전트-스킬/mcp-authorization-boundaries) | 토큰 대상·클라이언트별 동의·세션과 인증의 분리 |
| 2026-11-01 | [Decision Gate / JevAct](../논문-아티클/decision-gate-jevact) | 실행 전 검증·예산 소진 시 무검사 실행·혼합 평가 결과 |
| 2026-11-01 | [임베딩 모델 병합](../RAG-검색-문서/embedding-model-merging) | 공통 기반·입력 규칙·검색 회귀 평가 |
| 2026-11-01 | [Lightpanda](../에이전트-스킬/lightpanda-browser) | DOM·JavaScript 자동화와 렌더링·세션·성능 해석의 경계 |
| 2026-11-01 | [Agent Desktop](../에이전트-스킬/agent-desktop) | 접근성 트리 기반 대상 식별과 전달 증거에 따른 재시도 |
| 2026-10-31 | [LangGraph Persistence](../에이전트-스킬/langgraph-persistence) | 스레드 실행 상태와 스레드 간 장기 지식의 분리 |
| 2026-10-31 | [Claude Code sandboxing](../LLM-추론-인프라/claude-code-sandboxing) | 운영체제 수준의 파일·네트워크 경계와 자격 증명 분리 |

## 영역별 탐색

| 영역 | 다루는 질문 | 현재 등록 |
| --- | --- | --- |
| [기법](techniques) | 어떤 평가·설계·복구 방식을 쓸 것인가? | MERIT 메모리와 행동 충돌, DocLayout 근거 전달, RealtimeBench 행동 나이, 실행 출처 메모리의 근거 예산, 비전 RAG 페이지 검색, RAG 추가 검색의 이득과 손실, FreeHand 문맥 편집과 캐시, GraphRAG 입력 토큰 대조, 공유 메모리의 검색 노출, heard-bench 이중언어 검색, PerMem-Bench v2, NAVER Care AI, Nod 요청–작업 연결, Safe Personal RSI, 토스 SNAP, Dify 도구 호출 ID, MCP Skills, 한국어 표 OCR, 큰 표의 QA, 실행 중 지시 변경, OpticalRAG, MCP Tasks, 에이전트 평가 설계, 재시도 예산과 지터, A2A 작업 수명주기, Context as Infrastructure, ParetoSaddler, 멱등 API 재시도, MCP 보안 경계, Decision Gate, 임베딩 모델 병합 |
| [플랫폼](platforms) | 어떤 실행·격리·배포 환경을 쓸 것인가? | Claude 응답 재개와 도구 실행, Yandex ATS 전송과 복구, GPT-Live-1.2 영상과 위임, Eidolon 데스크톱 분기, Kubernetes Agent Sandbox 웜 풀, Gemini Interactions 도구 검색, Claude Managed Agents 도구 승인, 샌드박스 상태 복구, OpenRouter 관리 키, gVisor 보안 경계, 샌드박스의 파일과 네트워크 경계 |
| [도구](tools) | 어떤 개발·평가·운영 도구를 쓸 것인가? | Kordoc 쪽 번호와 인용, OpenMausBot 저장소 비교, AutoRAG 중복 파싱 경로 제거, RHWP 부분 PDF와 원본 쪽, Google Agents CLI 로그와 파일 보존, RHWP 셀별 승인과 저장, AutoRAG 파싱본 검색, OpenSearch 하이브리드 필터, Docling PDF 페이지 무결성, Miroir, pgvector 필터 검색, LLM Architecture Gallery, DSH Superagent, stack-diagram, Agent Desktop, Lightpanda |
| [언어와 프레임워크](languages-frameworks) | 어떤 언어·SDK·런타임을 쓸 것인가? | Pydantic 샌드박스 생성 복구, ADK 입력 대기와 병렬 호출, Pydantic 도구 철회와 재생, DBOS 영속 재시도와 step ID, Pydantic 백그라운드 도구 추적, Pydantic 도구 실패 기록과 재생, Pydantic AI 오래된 탭 검사, DeepSeek Responses와 대화 이력, ADK 평가 케이스 격리, Pydantic AI 한국어 도구 검색, Pydantic AI 스트림 거절 신호, DBOS 되감기와 실행 이력, ADK A2A 응답 저장, LangGraph 메시지 ID, Responses Tool Runner, Pydantic AI Harness, LangGraph tools 스트림, Univer Worktree와 Compare, A2A Python 클러스터, txtai, LangGraph의 실행 상태와 장기 메모리 |

빈 영역은 검토할 자료가 생기면 채운다. 기존 자료를 읽거나 채택한 것으로 추정해 일괄 등록하지 않는다.

## 채택 단계별 탐색

[Adopt](#adopt) · [Trial](#trial) · [Assess](#assess) · [Caution](#caution)

### Adopt

직접 검증한 조건과 적용 근거가 있는 선택. 현재 등록된 항목은 없다.

### Trial

성공 기준과 되돌리기 조건을 정하고 제한적으로 실험 중인 선택. 현재 등록된 항목은 없다.

### Assess

읽고 조사하거나 실험 후보로 검토하는 단계다. 아래 항목들은 아직 직접 검증하지 않았다.

| 자료 | 영역 | 읽기 상태 | 다음 질문 |
| --- | --- | --- | --- |
| [Pydantic 샌드박스 생성 복구](../에이전트-스킬/pydantic-sandbox-create-recovery) | 언어와 프레임워크 | 읽기 전 | 생성 성공 후 참조 저장 전 중단하면 새 워커가 같은 자원을 찾는가? |
| [ADK 입력 대기와 병렬 호출](../에이전트-스킬/adk-pause-parallel-tool-results) | 언어와 프레임워크 | 읽기 전 | 다른 호출의 결과를 보존하면서 승인 요청을 제때 표시하는가? |
| [MERIT 메모리와 행동 충돌](../논문-아티클/merit-memory-action-conflict) | 기법 | 읽기 전 | 같은 근거를 전달했을 때 실제 도구가 현재 값을 사용하는가? |
| [DocLayout 근거 전달](../RAG-검색-문서/doclayout-evidence-delivery) | 기법 | 읽기 전 | 찾은 근거 가운데 실제 모델 입력에 남은 근거를 별도 측정하는가? |
| [Pydantic 도구 철회와 재생](../에이전트-스킬/pydantic-tool-withdrawal-replay) | 언어와 프레임워크 | 읽기 전 | 모델 목록에서 도구를 숨긴 뒤에도 이전 호출을 실제로 차단하는가? |
| [DBOS 영속 재시도와 step ID](../에이전트-스킬/dbos-durable-retry-step-ids) | 언어와 프레임워크 | 읽기 전 | 재시도 상한만 변경한 뒤에도 기존 실행의 후속 step을 정확히 재생하는가? |
| [RealtimeBench 행동 나이](../논문-아티클/realtimebench-action-age) | 기법 | 읽기 전 | 같은 응답 지연에서도 실행 큐 대기에 따라 실제 적용과 오류가 달라지는가? |
| [실행 출처 메모리의 근거 예산](../논문-아티클/provenance-memory-evidence-budget) | 기법 | 읽기 전 | 동일한 후보와 예산에서 실제 전달된 원문 근거가 늘어나는가? |
| [Claude 응답 재개와 도구 실행](../에이전트-스킬/claude-resumable-tool-dispatch) | 플랫폼 | 읽기 전 | 마지막 응답에 도구가 없어도 앞에서 완성된 호출을 한 번만 실행하는가? |
| [Kordoc 쪽 번호와 인용](../RAG-검색-문서/kordoc-pagination-provenance) | 도구 | 읽기 전 | 임베딩 입력이 동일해도 인용 위치를 다시 검증하는가? |
| [Pydantic 백그라운드 도구 추적](../에이전트-스킬/pydantic-background-tool-telemetry) | 언어와 프레임워크 | 읽기 전 | 트레이스가 누락돼도 외부 작업과 저장된 결과의 판정이 유지되는가? |
| [Pydantic 도구 실패 기록과 재생](../에이전트-스킬/pydantic-step-persistence-replay) | 언어와 프레임워크 | 읽기 전 | 이전 버전에서 실패가 기록된 실행을 새 버전에서도 재생할 수 있는가? |
| [Yandex ATS 전송과 복구](../LLM-추론-인프라/yandex-ats-recovery-boundaries) | 플랫폼 | 읽기 전 | 복구 조건을 동일하게 맞춰도 전송 지연이 줄어드는가? |
| [Pax 체크포인트 스티어링](../에이전트-스킬/pax-checkpoint-steering) | 도구 | 읽기 전 | 접수된 입력이 같은 실행의 다음 모델 요청에 실제로 들어갔는가? |
| [Pydantic AI 오래된 탭 검사](../에이전트-스킬/pydantic-ui-conversation-head) | 언어와 프레임워크 | 읽기 전 | 같은 대화 ID로 두 탭이 요청할 때 실행 전에 다른 분기를 알아보는가? |
| [GPT-Live-1.2 영상과 위임](../LLM-추론-인프라/gpt-live-video-delegation) | 플랫폼 | 읽기 전 | 새 화면을 알아차린 시점과 대기 동작을 취소한 시점은 얼마나 다른가? |
| [Eidolon 데스크톱 분기](../LLM-추론-인프라/eidolon-desktop-fork) | 플랫폼 | 읽기 전 | 후보 생성만 앞당기는 것보다, 격리된 선실행이 얼마나 더 시간을 줄이는가? |
| [비전 RAG 페이지 검색](../RAG-검색-문서/vision-first-rag-page-retrieval) | 기법 | 읽기 전 | 같은 정답 페이지를 줘도 이미지가 표의 행·열을 더 정확히 읽는가? |
| [DeepSeek Responses와 대화 이력](../에이전트-스킬/deepseek-responses-stateless-history) | 언어와 프레임워크 | 읽기 전 | 두 번째 요청에 이전 도구 결과와 호출 ID가 그대로 남는가? |
| [ADK 평가 케이스 격리](../에이전트-스킬/adk-eval-case-isolation) | 언어와 프레임워크 | 읽기 전 | 같은 두 케이스의 실행 순서를 바꿔도 점수와 인용이 같은가? |
| [RAG 추가 검색의 이득과 손실](../RAG-검색-문서/selective-hybrid-evidence-gain) | 기법 | 읽기 전 | 후보부터 답변까지 필요한 근거가 모두 남는가? |
| [Kubernetes Agent Sandbox 웜 풀](../LLM-추론-인프라/agent-sandbox-warm-pool-latency) | 플랫폼 | 읽기 전 | 워커와 요청 패턴이 같을 때 첫 명령 성공률과 지연이 개선되는가? |
| [Gemini Interactions 도구 검색](../에이전트-스킬/gemini-interactions-tool-retrieval) | 플랫폼 | 읽기 전 | 도구를 실제로 검색한 턴과 후속 턴을 합쳐도 비용이 줄어드는가? |
| [Claude Managed Agents 도구 승인](../에이전트-스킬/claude-managed-custom-tool-approval) | 플랫폼 | 읽기 전 | 승인 뒤 초안이나 권한이 바뀌면 무엇을 다시 확인할 것인가? |
| [OpenMausBot 저장소 비교](../에이전트-스킬/openmausbot-shadow-compare) | 도구 | 읽기 전 | 복구 전 목록 불일치와 전환 차단이 재구축 뒤에도 기록되는가? |
| [AutoRAG 중복 파싱 경로 제거](../RAG-검색-문서/autorag-jikji-removal) | 도구 | 읽기 전 | 보조 경로를 빼면 어떤 근거와 답변이 실제로 달라지는가? |
| [Kordoc 삭제 표와 검색 근거](../RAG-검색-문서/kordoc-tracked-deleted-tables) | 도구 | 읽기 전 | 재파싱 후 예전 표가 검색과 인용에서 빠지는가? |
| [Pydantic AI 한국어 도구 검색](../에이전트-스킬/pydantic-korean-tool-search-cache) | 언어와 프레임워크 | 읽기 전 | 띄어쓰기 변형도 올바른 도구를 찾고, 검색을 거친 총비용은 줄어드는가? |
| [FreeHand 문맥 편집과 캐시](../논문-아티클/freehand-context-edit-cache) | 기법 | 읽기 전 | 긴 로그를 처음부터 짧게 보내는 편이 나중에 편집하는 것보다 나은가? |
| [GraphRAG 입력 토큰 대조](../논문-아티클/graphrag-token-matched-baseline) | 기법 | 읽기 전 | 같은 입력 길이에서도 시점·순서 질문에 그래프가 도움이 되는가? |
| [RHWP 부분 PDF와 원본 쪽](../RAG-검색-문서/rhwp-pdf-partial-page-map) | 도구 | 읽기 전 | 누락된 쪽은 다시 렌더링하고 보이지만 텍스트가 없는 쪽만 OCR로 보내는가? |
| [Google Agents CLI 로그와 파일 보존](../에이전트-스킬/agents-cli-telemetry-artifact-storage) | 도구 | 읽기 전 | 프롬프트 업로드를 꺼도 결과 파일이 재시작 뒤 남는가? |
| [Pydantic AI 스트림 거절 신호](../에이전트-스킬/pydantic-stream-rejection-boundary) | 언어와 프레임워크 | 읽기 전 | 거절된 초안이 재시도 답변이나 새로 열린 대화에 섞이지 않는가? |
| [DBOS 되감기와 실행 이력](../에이전트-스킬/dbos-rewind-attempt-stream) | 언어와 프레임워크 | 읽기 전 | 같은 작업 ID에서 어느 시도의 출력을 사용자 이력에 반영할 것인가? |
| [IndexRAG 원문 근거](../논문-아티클/indexrag-bridging-evidence) | 기법 | 읽기 전 | 연결문으로 원문을 다시 불러오면 필요한 근거가 모두 답변에 남는가? |
| [OpenCode 프롬프트 접수](../에이전트-스킬/opencode-prompt-admission) | 언어와 프레임워크 | 읽기 전 | 접수·훅 실행·중단 뒤 전달을 각각 어떤 기록으로 확인하는가? |
| [ADK A2A 응답 저장](../에이전트-스킬/adk-a2a-stream-session-finality) | 언어와 프레임워크 | 읽기 전 | 스트림이 끝난 뒤 세션을 새로 열어도 완전한 답변이 한 번만 보이는가? |
| [공유 메모리의 검색 노출](../논문-아티클/shared-memory-view-exposure) | 기법 | 읽기 전 | 응답 검사와 별도로 금지된 검색 단위가 모델에 전달됐는지 확인하는가? |
| [RHWP 셀별 승인과 저장](../RAG-검색-문서/rhwp-cell-approval-roundtrip) | 도구 | 읽기 전 | 부분 승인 후 문서를 다시 열어도 승인된 값만 남고 표 구조는 유지되는가? |
| [LangGraph 메시지 ID](../에이전트-스킬/langgraph-message-id-replay) | 언어와 프레임워크 | 읽기 전 | 중단 후 재개해도 화면이 같은 메시지를 새 항목으로 추가하지 않는가? |
| [heard-bench 이중언어 검색](../논문-아티클/heard-bench-paired-evidence-recall) | 기법 | 읽기 전 | 답변 채점과 분리했을 때 질문 언어에 따라 어떤 근거가 빠지는가? |
| [AutoRAG 파싱본 검색](../RAG-검색-문서/autorag-parsed-mirror-evidence) | 도구 | 읽기 전 | 식별자를 찾은 뒤 같은 버전의 원문에서 끊긴 근거까지 확인할 수 있는가? |
| [Responses Tool Runner](../에이전트-스킬/responses-tool-runner-stream-dispatch) | 언어와 프레임워크 | 읽기 전 | 스트림이 마지막에 실패하면 이미 실행한 호출과 대기 중인 호출을 어떻게 구분할 것인가? |
| [PerMem-Bench v2](../논문-아티클/permem-bench-retention-retrieval-qa) | 기법 | 읽기 전 | 답변 실패가 저장 누락인지, 검색 실패인지, 생성 실패인지 어떻게 구분할 것인가? |
| [샌드박스 상태 복구](../LLM-추론-인프라/sandbox-persistence-boundaries) | 플랫폼 | 읽기 전 | 작업을 이어갈 때 파일·실행 중 프로세스·외부 변경 중 무엇이 실제로 복구되는가? |
| [Pydantic AI Harness](../에이전트-스킬/pydantic-harness-instruction-authority) | 언어와 프레임워크 | 읽기 전 | 모델 요청에서 지시 역할과 출처를 어떻게 독립 확인할 것인가? |
| [OpenSearch 하이브리드 필터](../RAG-검색-문서/opensearch-hybrid-fusion-filter-window) | 도구 | 읽기 전 | 같은 필터로도 후보가 빠지는 조건을 어떻게 검증할 것인가? |
| [Docling PDF 페이지 무결성](../RAG-검색-문서/docling-pdf-source-page-integrity) | 도구 | 읽기 전 | 출력 성공, 페이지 완전성, 인용 정확도를 어떻게 따로 검사할 것인가? |
| [LangGraph tools 스트림](../에이전트-스킬/langgraph-live-tool-events) | 언어와 프레임워크 | 읽기 전 | 실행 중 청크 전달과 종료 후 일괄 전달을 어떻게 구분할 것인가? |
| [NAVER Care AI](../RAG-검색-문서/naver-care-ai-current-evidence) | 기법 | 읽기 전 | 과거 장애가 비슷해도 현재 근거 없이는 어떻게 판정을 보류할 것인가? |
| [Univer Worktree와 Compare](../에이전트-스킬/univer-worktree-review) | 언어와 프레임워크 | 읽기 전 | 고정 검토본, 실제 병합 결과와 최종 파일을 어떻게 따로 검증할 것인가? |
| [Nod 요청–작업 연결](../에이전트-스킬/nod-task-source-message) | 기법 | 읽기 전 | 한 턴에 여러 요청이 들어오면 각 작업이 어느 메시지에 답하는지 어떻게 검증할 것인가? |
| [Safe Personal RSI](../에이전트-스킬/safe-personal-rsi-admission) | 기법 | 읽기 전 | 현재 지시문 대비 어떤 권한 회귀와 정상 작업 실패가 새 버전 채택을 막아야 하는가? |
| [토스 SNAP](../LLM-추론-인프라/toss-snap-selective-routing) | 기법 | 읽기 전 | 어느 일치율과 채택률에서 폴백 포함 순비용이 줄어드는가? |
| [Dify 도구 호출 ID](../에이전트-스킬/dify-tool-call-identity) | 기법 | 읽기 전 | 병렬 호출을 구별하면서 스트림 갱신과 이력 재생을 어떻게 보존할 것인가? |
| [MCP Skills](../에이전트-스킬/mcp-skills-lazy-loading) | 기법 | 읽기 전 | 목록 조회·본문 로드·승인된 실행을 어디서 분리할 것인가? |
| [OpenRouter 관리 키](../LLM-추론-인프라/openrouter-management-key-scopes) | 플랫폼 | 읽기 전 | 조회와 상태 변경을 어떻게 구분하고, 집계에서 빠지는 데이터는 어떻게 표시할 것인가? |
| [한국어 표 OCR](../RAG-검색-문서/korean-table-ocr-routing) | 기법 | 읽기 전 | OCR이 셀과 헤더의 연결을 복구하는 경우를 어떻게 가려낼 것인가? |
| [큰 표의 QA](../RAG-검색-문서/table-qa-evidence-scope) | 기법 | 읽기 전 | 조회는 필요한 셀만 읽고, 집계는 대상 행 누락을 어떻게 막을 것인가? |
| [Miroir](../논문-아티클/miroir-agent-evaluation) | 도구 | 읽기 전 | 같은 시작 상태에서 목표 달성·범위 위반·외부 효과를 어떻게 따로 채점할 것인가? |
| [실행 중 지시 변경](../에이전트-스킬/steering-execution-boundaries) | 기법 | 읽기 전 | 큐 접수·모델 반영·도구 중단·외부 효과를 어떻게 구분할 것인가? |
| [A2A Python 클러스터](../에이전트-스킬/a2a-python-cluster-recovery) | 언어와 프레임워크 | 읽기 전 | 상태 공유·실행 소유권·장애 판정·외부 효과를 어떻게 구분할 것인가? |
| [OpticalRAG](../RAG-검색-문서/opticalrag) | 기법 | 읽기 전 | 압축 예산·답변 품질·출처 추적·총비용을 어떻게 따로 평가할 것인가? |
| [MCP Tasks](../에이전트-스킬/mcp-tasks-cancellation-contract) | 기법 | 읽기 전 | 취소 접수·작업 상태·실제 외부 효과를 어떻게 구분할 것인가? |
| [에이전트 평가 설계](../논문-아티클/agent-eval-outcomes-and-trials) | 기법 | 읽기 전 | 완료 주장·외부 상태·반복 신뢰성을 어떤 증거로 구분할 것인가? |
| [재시도 예산과 지터](../에이전트-스킬/retry-budget-and-jitter) | 기법 | 읽기 전 | 중첩 재시도의 하위 부하를 어디서 제한할 것인가? |
| [gVisor 보안 경계](../LLM-추론-인프라/gvisor-security-boundaries) | 플랫폼 | 읽기 전 | 커널 격리와 허용 데이터·목적지 정책을 어떻게 따로 검증할 것인가? |
| [txtai](../RAG-검색-문서/txtai-search-workflows) | 언어와 프레임워크 | 읽기 전 | 후보 검색·콘텐츠 필터·워크플로 완료 경계를 어떻게 검증할 것인가? |
| [pgvector 필터 검색](../RAG-검색-문서/pgvector-filtered-ann) | 도구 | 읽기 전 | 결과 개수·정렬·recall을 어떤 비용으로 함께 보장할 것인가? |
| [A2A 작업 수명주기](../에이전트-스킬/a2a-task-lifecycle) | 기법 | 읽기 전 | 재구독과 메시지 재시도의 복구 계약을 어떻게 구분할 것인가? |
| [Context as Infrastructure](../RAG-검색-문서/context-as-infrastructure) | 기법 | 읽기 전 | 품질·지연을 유지하며 가공·갱신 비용을 회수할 수 있는가? |
| [LLM Architecture Gallery](../LLM-추론-인프라/llm-architecture-gallery) | 도구 | 읽기 전 | 가중치·KV 추정과 실제 메모리의 차이를 어떻게 설명할 것인가? |
| [ParetoSaddler](../논문-아티클/paretosaddler) | 기법 | 읽기 전 | 탐색 비용까지 포함하면 어느 실행량에서 이득인가? |
| [DSH Superagent](../에이전트-스킬/dsh-superagent-prototype) | 도구 | 읽기 전 | 상태 저장과 외부 효과 사이의 중단·재시도를 어떻게 검증할 것인가? |
| [멱등 API 재시도](../에이전트-스킬/idempotent-api-retries) | 기법 | 읽기 전 | 재시도할 작업의 정체성과 외부 효과의 성공 증거를 어디에 보관할 것인가? |
| [stack-diagram](../에이전트-스킬/stack-diagram) | 도구 | 읽기 전 | 로고 출처와 추론된 토폴로지를 어떻게 검증할 것인가? |
| [MCP 보안 경계](../에이전트-스킬/mcp-authorization-boundaries) | 기법 | 읽기 전 | 요청 주체·위임 동의·세션 소유자를 어느 계층에서 검증할 것인가? |
| [Decision Gate / JevAct](../논문-아티클/decision-gate-jevact) | 기법 | 읽기 전 | 재수정과 강제 권한 검사를 어떻게 분리하고 시뮬레이터 의존성을 검증할 것인가? |
| [임베딩 모델 병합](../RAG-검색-문서/embedding-model-merging) | 기법 | 읽기 전 | 병합 호환성과 도메인별 검색 품질을 어떻게 따로 검증할 것인가? |
| [Lightpanda](../에이전트-스킬/lightpanda-browser) | 도구 | 읽기 전 | 목표 사이트의 호환성과 HTTP 오류·세션 상태를 어떻게 검증할 것인가? |
| [Agent Desktop](../에이전트-스킬/agent-desktop) | 도구 | 읽기 전 | 오래된 ref와 전달 불확실성을 하네스에서 어떻게 처리할 것인가? |
| [LangGraph의 실행 상태와 장기 메모리](../에이전트-스킬/langgraph-persistence) | 언어와 프레임워크 | 읽기 전 | 승인 대기 뒤 재시작할 때 어떤 상태를 복구할 것인가? |
| [에이전트 샌드박스의 파일과 네트워크 경계](../LLM-추론-인프라/claude-code-sandboxing) | 플랫폼 | 읽기 전 | 하위 프로세스에도 파일·네트워크 경계가 이어지는가? |

### Caution

구체적 위험이나 요구 충돌 때문에 신규 적용을 보류하는 선택. 현재 등록된 항목은 없다.

## 결정 이력

- **2026-12-23**: Claude 응답 재개와 도구 실행을 Platforms / Assess에 등록했다. 공개 1차 자료 검토이며 직접 실행하지 않았다. 읽기 전이다.
- **2026-12-23**: Kordoc 쪽 번호와 인용을 Tools / Assess에 등록했다. 공개 1차 자료 검토이며 직접 실행하지 않았다. 읽기 전이다.
- **2026-12-23**: Pydantic 백그라운드 도구 추적을 Languages and frameworks / Assess에 등록했다. 공개 1차 자료 검토이며 직접 실행하지 않았다. 읽기 전이다.

- **2026-12-22**: Pydantic 도구 실패 기록과 재생를 Languages and frameworks / Assess에 등록했다. 외부 자료를 검토했으며 직접 재현하지 않았다. 읽기 전이다.
- **2026-12-22**: Yandex ATS 전송과 복구를 Platforms / Assess에 등록했다. 외부 자료를 검토했으며 직접 재현하지 않았다. 읽기 전이다.

- **2026-12-20**: Pydantic AI 오래된 탭 검사를 Languages and frameworks / Assess에 등록했다. 출시 태그와 구현을 검토했으며 SDK는 실행하지 않았다. 읽기 전이다.

- **2026-12-19**: GPT-Live-1.2 영상과 위임를 Platforms / Assess에 등록했다. 공식 문서를 검토했고 API는 호출하지 않았다. 읽기 전이다.
- **2026-12-18**: Eidolon 데스크톱 분기를 Platforms / Assess에 등록했다. 공개 논문의 격리 구조와 평가를 확인했다. 직접 재현하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-17**: 비전 RAG 페이지 검색을 Techniques / Assess에 등록했다. 공개 구현과 모델 카드를 검토했으며 직접 실행하지 않았다. 읽기 상태는 읽기 전이다.
- **2026-12-16**: DeepSeek Responses와 대화 이력를 Languages and frameworks / Assess에 등록했다. 공식 문서와 버전 고정 가이드를 확인했다. API 호출은 하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-14**: RAG 추가 검색의 이득과 손실을 Techniques / Assess에 등록했다. 원문 표를 검토했고 재현하지 않았다. 읽기 상태는 읽기 전이다.
- **2026-12-13**: Kubernetes Agent Sandbox 웜 풀을 Platforms / Assess에 등록했다. 공개 벤치마크와 측정 정의를 검토했다. 재현은 하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-12**: Gemini Interactions 도구 검색을 Platforms / Assess에 등록했다. Google Cloud 공식 문서와 공개 사용량 예시를 확인했다. API 호출은 하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-11**: Claude Managed Agents 도구 승인을 Platforms / Assess에 등록했다. 공식 릴리스와 API 문서를 검토했다. 직접 실행하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-10**: OpenMausBot 저장소 비교를 Tools / Assess에 등록했다. 공개 릴리스와 태그 소스·테스트를 검토했다. 직접 재현하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-09**: AutoRAG 중복 파싱 경로 제거를 Tools / Assess에 등록했다. 공개 릴리스와 PR, 후속 이슈를 검토했다. 직접 재현하지 않았으며 읽기 상태는 읽기 전이다.
- **2026-12-08**: Kordoc 삭제 표와 검색 근거를 Tools / Assess에 등록했다. 공개 릴리스와 PR, AutoRAG 태그 소스를 검토했다. 직접 재현하지 않았으며 읽기 상태는 읽기 전이다.

- **2026-12-07**: Pydantic AI 한국어 도구 검색를 Languages and frameworks / Assess에 등록했다. 발행 릴리스·병합 코드와 공급자 문서를 확인했다. 직접 실행하지 않았고 읽기 상태는 읽기 전이다.

- **2026-12-06**: FreeHand 문맥 편집과 캐시 항목을 Techniques / Assess에 등록했다. 공개 논문, 실행 루프 및 가정 기반 비용 예시를 확인했으며 벤치마크 재현은 하지 않았다. 읽기 상태는 읽기 전이다.
- **2026-12-05**: GraphRAG 입력 토큰 대조 항목을 Techniques / Assess에 등록했다. 논문 v4의 입력 길이 대조를 검토했으며 재현은 하지 않았다. 읽기 상태는 읽기 전이다.
- **2026-12-04**: RHWP 부분 PDF와 원본 쪽 항목을 Tools / Assess에 등록했다. 공개 PR과 기여자 검증 보고를 검토했으며 재현은 하지 않았다. 읽기 상태는 읽기 전이다.
- **2026-12-04**: Google Agents CLI 로그와 파일 보존 항목을 Tools / Assess에 등록했다. v1.17.0 릴리스와 공식 관측 문서를 검토했으며 재현은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-12-03**: Pydantic AI 스트림 거절 신호 항목을 Languages and frameworks / Assess에 등록했다. v2.78.0 릴리스와 병합 PR 검토. 재현하지 않음. 읽기 상태는 읽기 전이다.
- **2026-12-03**: DBOS 되감기와 실행 이력 항목을 Languages and frameworks / Assess에 등록했다. 공식 API와 3.7.0 태그 테스트 검토. 재현하지 않음. 읽기 상태는 읽기 전이다.

- **2026-12-02**: IndexRAG 원문 근거 항목을 Techniques / Assess에 등록했다. 논문 표 8–9와 부록 F 검토. 재현하지 않음. 읽기 상태는 읽기 전이다.

- **2026-12-02**: OpenCode 프롬프트 접수 항목을 Languages and frameworks / Assess에 등록했다. 공식 플러그인·서버 API 문서 검토. 실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-12-01**: ADK A2A 응답 저장 항목을 Languages and frameworks / Assess에 등록했다. 릴리스·되돌림 커밋·태그 소스 검토. 재현하지 않음. 읽기 상태는 읽기 전이다.

- **2026-12-01**: 공유 메모리의 검색 노출 항목을 Techniques / Assess에 등록했다. 원문 표와 저자 감사 방법 검토. 검색·생성 재실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-12-01**: RHWP 셀별 승인과 저장 항목을 Tools / Assess에 등록했다. 공개 로드맵의 기여자 보고 검토. 실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-30**: LangGraph 메시지 ID 항목을 Languages and frameworks / Assess에 등록했다. 병합 PR과 회귀 테스트 코드 검토. 재실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-30**: heard-bench 이중언어 검색 항목을 Techniques / Assess에 등록했다. 공개 결과와 정답 근거 ID 재집계. 모델과 검색기는 새로 실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-30**: AutoRAG 파싱본 검색 항목을 Tools / Assess에 등록했다. 공개 릴리스, PR 및 공개 이슈 검토. 벤치마크를 재실행하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-29**: Responses Tool Runner 항목을 Languages and frameworks / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-29**: PerMem-Bench v2 항목을 Techniques / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-29**: 샌드박스 상태 복구 항목을 Platforms / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-28**: Pydantic AI Harness 항목을 Languages and frameworks / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-28**: OpenSearch 하이브리드 필터 항목을 Tools / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-28**: Docling PDF 페이지 무결성 항목을 Tools / Assess에 등록했다. 공개 1차 자료 정적 검토이며 실행 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-27**: LangGraph tools 스트림 항목을 Languages and frameworks / Assess에 등록했다. 병합 PR·회귀 테스트와 릴리스 이력 정적 검토. 실행·지연 측정은 하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-27**: NAVER Care AI 항목을 Techniques / Assess에 등록했다. 공개 발표 요약 정적 검토. 재현·모델 호출은 하지 않음. 읽기 상태는 읽기 전이다.

- **2026-11-26**: Univer Worktree와 Compare를 Languages and frameworks / Assess에 등록했다. 공식 문서·고정 CLI 계약·검사 코드의 정적 검토이며 병합·변환 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-25**: Nod 요청–작업 연결을 Techniques / Assess에 등록했다. 공개 릴리스·태그 코드와 테스트 정적 검토이며 실행·재현은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-24**: Safe Personal RSI를 Techniques / Assess에 등록했다. arXiv v2 본문과 표 정적 검토이며 실행·재현은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-23**: 토스 SNAP을 Techniques / Assess에 등록했다. 공개 운영 사례 정적 검토이며 재현·모델 호출은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-22**: Dify 도구 호출 ID를 Techniques / Assess에 등록했다. 병합된 변경과 공개 릴리스 정적 검토이며 재현·실행은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-21**: MCP Skills Beta를 Techniques / Assess에 등록했다. 공개 명세의 정적 검토이며 클라이언트 연동·실행·측정은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-18**: ATR과 TRACE를 큰 표의 QA 검토 자료로 묶어 Techniques / Assess에 등록했다. 공개 논문 정적 검토이며 재현·모델 호출은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-17**: Miroir를 Tools / Assess로 등록했다. 공개 문서·Gitea 예제 정적 검토이며 설치·실행·모델 호출은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-16**: OpenClaw·Responses API의 steering 계약 비교를 Techniques / Assess로 등록했다. 공식 문서 정적 검토이며 런타임 실행·모델 호출·실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-15**: A2A Python 클러스터 구현과 장애 복구 제안을 Languages and frameworks / Assess로 등록했다. v1.2.0 출시 기능과 Draft PR을 구분한 정적 검토이며 실행·장애 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-14**: OpticalRAG 논문 v1을 Techniques / Assess로 등록했다. 본문·부록 정적 검토이며 학습·모델 호출·재현 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-13**: MCP Tasks 확장의 공식 명세·스키마를 Techniques / Assess로 등록했다. 정적 검토이며 SDK 실행·도구 호출·장애 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-12**: Anthropic의 에이전트 평가 실무 가이드를 Techniques / Assess로 등록했다. 공개 원문 검토이며 모델 호출·평가 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-11**: AWS의 타임아웃·재시도·지터 원문을 Techniques / Assess로 등록했다. 문서 검토이며 부하 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-10**: gVisor 공식 보안 소개·모델 문서를 Platforms / Assess로 등록했다. 문서 검토이며 설치·실행·보안 시험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-09**: txtai 공식 문서를 Languages and frameworks / Assess로 등록했다. 정적 자료 검토이며 설치·모델 호출·검색 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-08**: pgvector 공식 필터링·반복 스캔 문서를 Tools / Assess로 등록했다. 정적 문서·코드 검토이며 DB 실행·성능 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-07**: A2A 공식 작업 수명주기·스트리밍 계약을 Techniques / Assess로 등록했다. 문서 검토이며 SDK 실행·장애 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-06**: Context as Infrastructure 논문 v1을 Techniques / Assess로 등록했다. 본문 검토이며 실행·비용 실측은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-05**: LLM Architecture Gallery를 Tools / Assess로 등록했다. 제작자 페이지·계산식 설명 검토이며 추론 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-04**: ParetoSaddler 논문 v1을 Techniques / Assess로 등록했다. 본문·부록 검토이며 최적화·재현 실험은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-04**: DSH Superagent 공개 구현을 Tools / Assess로 등록했다. 정적 검토이며 설치·실행은 하지 않았다. 읽기 상태는 읽기 전이다.

- **2026-11-03**: AWS Builders’ Library의 멱등 API 설계를 Techniques / Assess로 등록했다. 본문 검토이며 API 호출·장애 실험은 하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-02**: 요청받은 stack-diagram을 Tools / Assess로 등록했다. 고정 커밋의 문서·구현 검토이며 설치·생성·렌더링은 하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-02**: MCP 공식 보안 가이드를 Techniques / Assess로 등록했다. 본문 검토이며 서버 설치·보안 실험은 하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-01**: 요청받은 Decision Gate 논문 v1을 Techniques / Assess로 등록했다. 본문·부록 검토이며 실행·재현은 하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-01**: 임베딩 모델 병합을 Techniques / Assess로 등록했다. 공식 문서와 예제 검토이며 병합·성능 실험은 하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-01**: Lightpanda를 Tools / Assess로 등록했다. 공식 문서와 벤치마크 자료 검토이며 직접 실행하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-11-01**: Agent Desktop을 Tools / Assess로 등록했다. 공식 문서와 구현 검토이며 직접 실행하지 않았다. 사용자 읽기 상태는 읽기 전이다.

- **2026-10-31**: 자료 두 건을 Assess로 등록했다. 읽기 상태는 모두 읽기 전이다. 기술 채택 결정은 아직 없다.

항목의 단계가 바뀌면 날짜, 적용 조건, 검증 근거와 남은 위험을 이력으로 남긴다. 상세 실험과 메모는 연결된 원래 글에 보존한다.
