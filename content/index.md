---
title: Donggyun의 지식베이스
---

AI 기술 조사와 직접 수행한 연구를 주제별로 모았습니다.

- **특정 자료를 찾을 때**: 아래 주제별 목차에서 제목을 선택합니다.
- **자료의 검토·채택 단계를 볼 때**: [[기술-레이더/index|기술 레이더]]에서 영역과 단계별로 살펴봅니다.
- **읽는 순서를 정할 때**: [[READING-GUIDE|주제별 읽기 가이드]]를 참고합니다.
- **직접 수행한 실험을 볼 때**: [[메모리-연구/연구-안내|메모리 연구 안내]]에서 연구별 질문과 결과 해석 범위를 확인합니다.

## 기술 레이더

**[[기술-레이더/index|기술 레이더 열기]]** — 새로 수집한 자료, 네 가지 기술 영역, Adopt · Trial · Assess · Caution 현황을 한곳에서 본다.

[[기술-레이더/techniques|기법]] · [[기술-레이더/platforms|플랫폼]] · [[기술-레이더/tools|도구]] · [[기술-레이더/languages-frameworks|언어와 프레임워크]]

## 주제별 목차

| 주제 | 내용 |
| --- | --- |
| [기술 레이더](기술-레이더/) | 최신 수집 자료와 영역별·채택 단계별 탐색 |
| [메모리 연구](#memory) | 직접 수행한 절차 그래프·신경 메모리·커넥톰 실험 |
| [RAG와 검색](#rag) | 문서 처리, 희소·벡터·그래프 검색, 평가 |
| [에이전트와 스킬](#agents) | 런타임, 도구, 스킬, 개발 워크플로 |
| [LLM과 추론 인프라](#inference) | 모델, 서빙, 로컬 추론, 운영·격리 |
| [논문과 평가](#papers) | 메모리·스킬 진화, 신뢰성, 평가 방법 |
| [기타 자료](#resources) | 기술 자료, 커뮤니티, 공개 경진대회 |

<span id="memory"></span>

## 직접 수행한 메모리 연구

| 연구 | 읽기 시작점 |
| --- | --- |
| 절차 그래프와 Grounded Memory | [구조·재현 결과·결합 실험](메모리-연구/절차-그래프-읽기) |
| 신경 메모리 | [합성 회상·사람 대화·개입 대조](메모리-연구/신경-메모리-읽기) |
| 초파리 커넥톰 | [실제 회로·용량·간섭 실험](메모리-연구/커넥톰-읽기) |
| Harness² | [JobBench 4개 과제·PPC 결과·전이 미관찰](메모리-연구/harness2/RESULTS) |

[[메모리-연구/연구-안내|연구 전체 안내와 결과 해석 기준]]

> [!example]- 절차 그래프 — 설계와 실험 보고서
> - [[메모리-연구/procedural-graphs/README|절차 그래프 재현 — 초기 README]]
> - [[메모리-연구/procedural-graphs/REVIEW|재현 및 결합 후기]]
> - [[메모리-연구/procedural-graphs/docs/BENCHMARK|Benchmark acquisition and evaluation protocol]]
> - [[메모리-연구/procedural-graphs/docs/COMBINED_DESIGN|결합 모델 재설계: 공진화하는 절차 귀속 메모리]]
> - [[메모리-연구/procedural-graphs/docs/DUAL_MEMORY|Grounded semantic memory + procedural memory]]
> - [[메모리-연구/procedural-graphs/docs/PAPER_NOTES|Two-paper claim ledger]]
> - [[메모리-연구/procedural-graphs/docs/REPRODUCTION_SPEC|Two-paper reproduction specification]]
> - [[메모리-연구/procedural-graphs/results/EXPERIMENT_REPORT_KO|Grounded Semantic Memory × Procedural Graph 재현 보고서]]
> - [[메모리-연구/procedural-graphs/results/POKER_AND_EVOLVE_2026-10|포커 포트와 그래프 진화 추가 실행 — 2026-10]]

> [!example]- 신경 메모리 — 모델과 실험 보고서
> - [[메모리-연구/neural-memory/neural-memory/MEMORY_PATH_DIAGNOSTIC_REPORT|메모리 경로 원인 분리 실험 — 2026-09-26]]
> - [[메모리-연구/neural-memory/neural-memory/PAPER|What a Bounded Memory Layer Can and Cannot Do Before the Query Arrives]]
> - [[메모리-연구/neural-memory/neural-memory/README|신경 메모리 모델·실험 안내]]
> - [[메모리-연구/neural-memory/neural-memory/RESEARCH|Research reuse map]]
> - [[메모리-연구/neural-memory/neural-memory/RESTART_EXPERIMENT_REPORT|메모리 모델 재설계 실험 보고 (2026-09-25 KST)]]
> - [[메모리-연구/neural-memory/neural-memory/RESTART_SPEC|Neural memory restart: falsifiable design v0]]
> - [[메모리-연구/신경-메모리-실험-흐름|신경 메모리 — 실험을 바꿔 간 과정]]
> - [[메모리-연구/neural-memory/neural-memory/RESULTS|신경 메모리 실험 원장 — Phase 0–89]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_ACQUISITION_REPORT|기존 상태 이후 새 사실 획득 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_BALANCE_REPORT|정정·반복 간섭 균형 실험 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_COUNTERFACTUAL_LEARNING_REPORT|반사실 미래 대화 손실과 중간 구간 획득 진단 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_EXPERIMENT_REPORT|연속 대화 메모리 파일럿 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_GENERALIZATION_REPORT|기억 거리·잡담 위치 일반화 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_HUMAN_E2E_REPORT|실제 사람 대화 연속성 평가 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_HUMAN_FROZEN_REPORT|사람 대화로 기억 경로만 학습한 실험 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_NEURAL_WRITER_REPORT|학습형 writer와 상태 소실 진단 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_OPEN_VOCAB_REPORT|값 다양성 대조와 미학습 값 전이 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_READ_ADAPTER_REPORT|토큰 조건부 기억 읽기 실험 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_REGRESSION_REPAIR_REPORT|Stream-memory regression repair — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_RETENTION_REPORT|정정 표현 다양화·출력 유지 제약 실험 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_REVISION_REPORT|신경망 기억의 정정 학습 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_SPEC|연속 대화로 학습하는 신경망 메모리 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_STATE_DIAGNOSTIC_REPORT|사람 대화 기억 상태의 정보·읽기 분리 진단 — 2026-09-28]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_TRANSFER_REPORT|어휘 전이·경쟁 잡담·정정 검사 — 2026-09-27]]
> - [[메모리-연구/neural-memory/neural-memory/STREAM_MEMORY_UPDATE_REPORT|기억 갱신 경로 진단 — 2026-09-27]]

> [!example]- 연구 결론과 측정 기록
> - [[메모리-연구/neural-memory/board/001-valence-to-action|001 — the valence-to-action gap]]
> - [[메모리-연구/neural-memory/board/002-data-loss|002 — 4.8GB destroyed by a cleanup, and what it costs]]
> - [[메모리-연구/neural-memory/board/003-write-time-selection|003 — write-time selection]]
> - [[메모리-연구/neural-memory/board/004-harness-hazards|004 — hazards in the repair harness that have not bitten yet]]
> - [[메모리-연구/neural-memory/board/README|board]]
> - [[메모리-연구/neural-memory/board/claims|What we believe, and what measured it]]
> - [[메모리-연구/neural-memory/board/open|Open questions]]

> [!example]- 초파리 커넥톰 — 실험 원장
> - [[메모리-연구/neural-memory/fly-connectome/README|초파리 커넥톰 연구 — 실험 기록]]

- [[메모리-연구/neural-memory/FINDINGS|What this repository knows about memory for agents]]
- [[메모리-연구/neural-memory/README|신경 메모리 연구 저장소 안내]]

<span id="rag"></span>

## RAG · 검색 · 문서 처리

- [[RAG-검색-문서/doclayout-evidence-delivery|DocLayout-MM-RAG Bench: 찾은 근거와 모델에 전달한 근거는 다르다]]
- [[RAG-검색-문서/kordoc-pagination-provenance|Kordoc: 글이 같아도 인용하는 페이지는 달라질 수 있다]]
희소·벡터·그래프 검색, 문서 색인과 파싱, 검색 품질 평가.

- [[RAG-검색-문서/vision-first-rag-page-retrieval|비전 RAG: 페이지를 찾는 것과 표의 셀을 읽는 것은 다르다]]
- [[RAG-검색-문서/selective-hybrid-evidence-gain|RAG: 추가 검색은 어떤 질문을 살리고 놓치는가]]
- [[RAG-검색-문서/autorag-jikji-removal|AutoRAG: 중복 파싱 경로를 빼도 필요한 근거를 찾는가]]
- [[RAG-검색-문서/kordoc-tracked-deleted-tables|Kordoc: 삭제된 표가 검색 근거로 남는지 확인하기]]
- [[RAG-검색-문서/rhwp-pdf-partial-page-map|RHWP: PDF에서 빠진 쪽과 OCR이 필요한 쪽은 다르다]]
- [[RAG-검색-문서/rhwp-cell-approval-roundtrip|RHWP: 승인한 셀만 저장됐는지 다시 열어 확인하기]]
- [[RAG-검색-문서/autorag-parsed-mirror-evidence|AutoRAG 파싱본 검색: 코드를 찾고 원문으로 돌아가기]]
- [[RAG-검색-문서/opensearch-hybrid-fusion-filter-window|OpenSearch 하이브리드 검색 — 필터 위치가 후보를 바꾼다]]
- [[RAG-검색-문서/docling-pdf-source-page-integrity|Docling PDF — 페이지 누락과 인용 위치 오류 구분하기]]
- [[RAG-검색-문서/naver-care-ai-current-evidence|NAVER Care AI — 과거 장애는 후보, 현재 상태는 판정 근거]]
- [[RAG-검색-문서/korean-table-ocr-routing|한국어 표 OCR — 언제 다시 읽을지 평가하기]]
- [[RAG-검색-문서/table-qa-evidence-scope|큰 표의 QA — 필요한 셀과 빠짐없는 행 집합]]
- [[RAG-검색-문서/opticalrag|OpticalRAG — 시각 토큰 압축과 전체 비용의 구분]]
- [[RAG-검색-문서/txtai-search-workflows|txtai — 검색 후보와 콘텐츠 저장소를 결합하는 프레임워크]]
- [[RAG-검색-문서/pgvector-filtered-ann|pgvector 필터 검색 — 결과 개수·정렬·recall은 다른 계약]]
- [[RAG-검색-문서/context-as-infrastructure|Context as Infrastructure — 검색과 읽기 비용을 분리하기]]
- [[RAG-검색-문서/embedding-model-merging|임베딩 모델 병합 — 호환성 검사와 검색 평가]]
- [[RAG-검색-문서/anydoc|anydoc (Firecrawl)]]
- [[RAG-검색-문서/cerebras-knowledge-base-pgvector-rrf-mcp|Cerebras 사내 지식 베이스 설계 (PyTorchKR 해설)]]
- [[RAG-검색-문서/classifier-dev|classifier.dev]]
- [[RAG-검색-문서/graphify|Graphify]]
- [[RAG-검색-문서/inference-free-splade-blog|Inference-Free SPLADE (Kumar Shivendu 블로그)]]
- [[RAG-검색-문서/markitdown|MarkItDown]]
- [[RAG-검색-문서/mongodb-crewai-ecommerce-agents|Building E-commerce AI Agents on MongoDB with CrewAI]]
- [[RAG-검색-문서/opendataloader-pdf|OpenDataLoader PDF]]
- [[RAG-검색-문서/pageindex|PageIndex]]
- [[RAG-검색-문서/ragas|Ragas]]
- [[RAG-검색-문서/ragu|RAGU (Retrieval-Augmented Graph Utility)]]
- [[RAG-검색-문서/semantica|Semantica]]
- [[RAG-검색-문서/splade-v3-doc|naver/splade-v3-doc]]
- [[RAG-검색-문서/vector-db-comparison-2023|2023년을 위한 벡터 데이터베이스 선택 비교 및 안내 (jinicoding)]]

<span id="agents"></span>

## 에이전트 · 스킬 · 개발 도구

- [[에이전트-스킬/iamnotskydive|I Am Not Skydive — Real-time Computer Use Agent]]: 실행 중 관측과 판단, 입력 실행의 시간축 분리 실험.

- [[에이전트-스킬/pydantic-sandbox-create-recovery|Pydantic AI: 샌드박스 생성과 참조 저장 사이에서 죽었을 때]]
- [[에이전트-스킬/adk-pause-parallel-tool-results|ADK: 한 도구가 입력을 기다릴 때 병렬 호출의 결과는 남는가]]
- [[에이전트-스킬/pydantic-tool-withdrawal-replay|Pydantic AI: 도구가 사라졌을 때 모델 통지와 실행 거절]]
- [[에이전트-스킬/dbos-durable-retry-step-ids|DBOS Durable Retries: 재시도 설정도 재생 경로를 바꾼다]]

- [[에이전트-스킬/pydantic-background-tool-telemetry|Pydantic AI: 도구 시작 응답과 실제 실행 완료를 따로 추적한다]]
- [[에이전트-스킬/claude-resumable-tool-dispatch|Claude Resumable Messages: 응답이 끊겨도 도구는 턴 끝에 실행한다]]
에이전트 런타임, 도구 실행, 스킬과 개발 워크플로.

- [[에이전트-스킬/pydantic-step-persistence-replay|Pydantic StepPersistence: 실패 기록을 바꾸면 재생도 달라진다]]
- [[에이전트-스킬/pax-checkpoint-steering|Pax: 실행 중 입력을 같은 턴에 넣을 때]]
- [[에이전트-스킬/pydantic-ui-conversation-head|Pydantic AI: 오래된 탭의 요청을 모델 실행 전에 막기]]
- [[에이전트-스킬/deepseek-responses-stateless-history|DeepSeek Responses: 응답 ID가 있어도 대화가 이어지지 않는 이유]]
- [[에이전트-스킬/adk-eval-case-isolation|ADK 평가: 케이스 순서가 점수를 바꿀 때]]
- [[에이전트-스킬/gemini-interactions-tool-retrieval|Gemini 도구 검색: 첫 턴에서 줄어든 토큰은 어디로 가나]]
- [[에이전트-스킬/claude-managed-custom-tool-approval|Claude Managed Agents: 도구 승인이 곧 실행 허가는 아니다]]
- [[에이전트-스킬/openmausbot-shadow-compare|OpenMausBot: 저장소를 고치기 전에 두 기록을 비교한다]]

- [[에이전트-스킬/pydantic-korean-tool-search-cache|Pydantic AI: 한국어 도구 검색과 캐시를 따로 보기]]
- [[에이전트-스킬/agents-cli-telemetry-artifact-storage|Google Agents CLI: 트레이스에 본문이 없어도 프롬프트는 남을 수 있다]]
- [[에이전트-스킬/pydantic-stream-rejection-boundary|Pydantic AI: 이미 흘러간 답변을 거절하고 다시 시작할 때]]
- [[에이전트-스킬/dbos-rewind-attempt-stream|DBOS: 작업을 되감아도 이전 스트림은 남는다]]
- [[에이전트-스킬/opencode-prompt-admission|OpenCode: 프롬프트 한 번 접수와 훅 한 번 실행은 다르다]]
- [[에이전트-스킬/adk-a2a-stream-session-finality|ADK A2A: 화면에 보인 답변이 세션에 남는 조건]]
- [[에이전트-스킬/langgraph-message-id-replay|LangGraph 메시지 ID: 저장할 때 한 번 정하기]]
- [[에이전트-스킬/responses-tool-runner-stream-dispatch|Responses Tool Runner — 완성된 호출을 언제 실행할 것인가]]
- [[에이전트-스킬/pydantic-harness-instruction-authority|Pydantic AI Harness — 지시문을 어디에 싣는가]]
- [[에이전트-스킬/langgraph-live-tool-events|LangGraph tools 스트림 — 도구가 끝나기 전에 진행 이벤트를 받기]]
- [[에이전트-스킬/glove-foundry-three-assistants|Glove Foundry 세 가지 보조 에이전트 — 대화, 위임, 실행 경계]]
- [[에이전트-스킬/univer-worktree-review|Univer Worktree와 Compare — 문서 검토본과 실제 반영의 구분]]
- [[에이전트-스킬/nod-task-source-message|Nod — 동시에 들어온 요청을 각 작업에 묶기]]
- [[에이전트-스킬/safe-personal-rsi-admission|Safe Personal RSI — 에이전트 지시문 변경의 채택 기준]]
- [[에이전트-스킬/dify-tool-call-identity|Dify 도구 호출 ID — 스트림 슬롯과 이력의 식별자를 구분하기]]
- [[에이전트-스킬/mcp-skills-lazy-loading|MCP Skills — 목록 발견과 본문 로드를 분리하기]]
- [[에이전트-스킬/mcp-tasks-cancellation-contract|MCP Tasks — 비동기 작업의 완료·취소·보존 계약]]
- [[에이전트-스킬/retry-budget-and-jitter|재시도 예산과 지터 — 복구가 과부하를 키우지 않게 하기]]
- [[에이전트-스킬/steering-execution-boundaries|실행 중 지시 변경 — 접수·모델 반영·도구 중단의 경계]]
- [[에이전트-스킬/a2a-python-cluster-recovery|A2A Python 클러스터 — 상태 공유와 장애 복구의 경계]]
- [[에이전트-스킬/a2a-task-lifecycle|A2A 작업 수명주기 — 스트림 재연결과 실행 재시도의 경계]]
- [[에이전트-스킬/dsh-superagent-prototype|DSH Superagent — 작업 상태와 외부 실행을 분리하는 구조]]
- [[에이전트-스킬/idempotent-api-retries|멱등 API — 재시도에서 같은 의도를 식별하는 계약]]
- [[에이전트-스킬/stack-diagram|stack-diagram — 로고 기반 HTML 아키텍처 다이어그램]]
- [[에이전트-스킬/mcp-authorization-boundaries|MCP 보안 경계 — 토큰·동의·세션]]
- [[에이전트-스킬/langgraph-persistence|LangGraph의 실행 상태와 장기 메모리]]
- [[에이전트-스킬/lightpanda-browser|Lightpanda — DOM과 JavaScript 중심 자동화 브라우저]]
- [[에이전트-스킬/agent-desktop|Agent Desktop — 접근성 트리와 재시도 계약]]
- [[에이전트-스킬/actguard|ActGuard (binzhwang)]]
- [[에이전트-스킬/ag-ui-docs|AG-UI (Agent-User Interaction Protocol) 공식 문서]]
- [[에이전트-스킬/agency-agents|agency-agents (msitarzewski)]]
- [[에이전트-스킬/agent-skills|addyosmani/agent-skills]]
- [[에이전트-스킬/agent-status-protocol|ASP — 에이전트의 상태를 누가 보고하고, 누가 판단하는가]]
- [[에이전트-스킬/agentspace|AgentSpace (HKUDS)]]
- [[에이전트-스킬/ai-engineering-from-scratch|AI Engineering from Scratch (rohitg00)]]
- [[에이전트-스킬/claude-code-best-practice|claude-code-best-practice]]
- [[에이전트-스킬/claw-code|Claw Code]]
- [[에이전트-스킬/copilotkit-openbot|OpenBot (CopilotKit)]]
- [[에이전트-스킬/dashi-ppt-skill|Dashi PPT Skill — 브라우저에서 편집하는 프레젠테이션]]
- [[에이전트-스킬/diagram-design|diagram-design]]
- [[에이전트-스킬/firecrawl-web-agent|Firecrawl Web Agent]]
- [[에이전트-스킬/generic-agent|GenericAgent]]
- [[에이전트-스킬/gepa|GEPA (gepa-ai)]]
- [[에이전트-스킬/headroom|Headroom]]
- [[에이전트-스킬/hermes-bot-mode|Hermes Bot Mode (NousResearch)]]
- [[에이전트-스킬/huashu-design|huashu-design]]
- [[에이전트-스킬/im-not-ai|im-not-ai]]
- [[에이전트-스킬/insane-search|insane-search (fivetaku)]]
- [[에이전트-스킬/k-skill|k-skill]]
- [[에이전트-스킬/mengto-skills|Agent Skills (MengTo/Skills)]]
- [[에이전트-스킬/multica|Multica]]
- [[에이전트-스킬/neurons|Neurons]]
- [[에이전트-스킬/nullclaw|NullClaw]]
- [[에이전트-스킬/onyx|Onyx]]
- [[에이전트-스킬/open-design|OpenDesign — 코딩 에이전트를 디자인 작업공간으로 확장하기]]
- [[에이전트-스킬/openviking|OpenViking (volcengine)]]
- [[에이전트-스킬/openworker|OpenWorker (Andrew Ng)]]
- [[에이전트-스킬/pytorchkr-ag-ui-copilotkit|AG-UI feat. CopilotKit (PyTorchKR 포스트)]]
- [[에이전트-스킬/sanglard-agent-md|Agent.md for LLM-assisted code quality (Fabien Sanglard)]]
- [[에이전트-스킬/weknora|WeKnora (Tencent)]]
- [[에이전트-스킬/working-with-agents-code-review|우리는 어떻게 에이전트와 일해야 하는가]]

<span id="inference"></span>

## LLM · 추론 · 운영 인프라

모델 구조, 로컬 추론, 서빙과 격리·운영 사례.

- [[LLM-추론-인프라/yandex-ats-recovery-boundaries|Yandex ATS: 에이전트 전송을 빠르게 하면서 바뀐 복구 보장]]
- [[LLM-추론-인프라/gpt-live-video-delegation|GPT-Live-1.2: 실시간 영상과 위임된 작업의 경계]]
- [[LLM-추론-인프라/eidolon-desktop-fork|Eidolon: GUI 명령을 복제 데스크톱에서 먼저 실행하기]]
- [[LLM-추론-인프라/agent-sandbox-warm-pool-latency|Kubernetes Agent Sandbox: 충돌이 줄어도 지속 부하는 느려질 수 있다]]
- [[LLM-추론-인프라/sandbox-persistence-boundaries|샌드박스 상태 복구 — 디스크·메모리·외부 효과의 경계]]
- [[LLM-추론-인프라/toss-snap-selective-routing|토스 SNAP — 소형 모델이 맡을 요청을 검증으로 고르기]]
- [[LLM-추론-인프라/openrouter-management-key-scopes|OpenRouter 관리 키 — 접근 범위와 쓰기 권한은 다른 축이다]]
- [[LLM-추론-인프라/gvisor-security-boundaries|gVisor — 커널 격리와 데이터 접근 정책의 경계]]
- [[LLM-추론-인프라/llm-architecture-gallery|LLM Architecture Gallery — 모델 구조와 추론 메모리의 비교 기준]]
- [[LLM-추론-인프라/claude-code-sandboxing|에이전트 샌드박스의 파일과 네트워크 경계]]
- [[LLM-추론-인프라/apertus-v1-5-70b|Apertus v1.5 70B]]
- [[LLM-추론-인프라/inflab-ai-gateway|인프랩 AI Gateway 도입기]]
- [[LLM-추론-인프라/lucebox-hub|Lucebox Hub]]
- [[LLM-추론-인프라/microvm-isolation-2026|Your Container Is Not a Sandbox - MicroVM Isolation in 2026]]
- [[LLM-추론-인프라/multi-agent-cad|Multi-Agent CAD (MAC)]]
- [[LLM-추론-인프라/openclip|OpenClip]]
- [[LLM-추론-인프라/opencut|OpenCut]]
- [[LLM-추론-인프라/qwen-ai-home|Qwen (qwen.ai) 홈]]
- [[LLM-추론-인프라/qwen3-5-9b|Qwen3.5-9B]]
- [[LLM-추론-인프라/reddit-qwen36-27b-q40-mtp-gguf|Reddit r/LocalLLaMA - Qwen 3.6 27B Q4_0 MTP GGUF]]
- [[LLM-추론-인프라/reddit-why-not-microvm|Reddit r/sysadmin - Why not use microVM?]]
- [[LLM-추론-인프라/univa-ai|UNIVA (ZEPHY)]]
- [[LLM-추론-인프라/vllm-moriio-kv-connector|vLLM MoRIIO KV Connector (단일 노드 PD Disaggregation)]]
- [[LLM-추론-인프라/woowa-ai-platform-2-llmops|우아한형제들 AI플랫폼 2.0 — LLMOps (GenAI Studio·SDK·API Gateway·Labs)]]

<span id="papers"></span>

## 논문 · 평가 · 학습 방법

- [[논문-아티클/merit-memory-action-conflict|MERIT: 최신 기억을 찾아도 행동은 오래된 값을 쓸 수 있다]]
- [[논문-아티클/realtimebench-action-age|RealtimeBench: 모델 응답 속도와 행동이 적용될 때의 나이를 구분한다]]
- [[논문-아티클/provenance-memory-evidence-budget|실행 출처 기반 메모리 검색: 후보 구성과 그래프 전파를 따로 평가한다]]

메모리·스킬 진화, 신뢰성, 평가 방법과 연구 관점.

- [[논문-아티클/freehand-context-edit-cache|FreeHand: 문맥을 줄여도 캐시 비용이 바로 줄지는 않는다]]
- [[논문-아티클/graphrag-token-matched-baseline|GraphRAG를 비교할 때 입력 토큰부터 맞추기]]
- [[논문-아티클/indexrag-bridging-evidence|IndexRAG: 답변 개선과 원문 근거 손실]]
- [[논문-아티클/shared-memory-view-exposure|공유 메모리: 검색으로 노출된 근거와 답변을 따로 재기]]
- [[논문-아티클/heard-bench-paired-evidence-recall|heard-bench: 질문 언어만 바꿔 근거 검색 비교하기]]
- [[논문-아티클/permem-bench-retention-retrieval-qa|PerMem-Bench v2 — 보존·검색·답변 실패를 나눠 보기]]
- [[논문-아티클/agent-eval-outcomes-and-trials|에이전트 평가 설계 — 완료 주장·상태 변화·반복 신뢰성]]
- [[논문-아티클/miroir-agent-evaluation|Miroir — 상태 리셋과 실제 결과 채점]]
- [[논문-아티클/paretosaddler|ParetoSaddler — 품질과 비용을 함께 보는 하네스 최적화]]
- [[논문-아티클/decision-gate-jevact|Decision Gate — 실행 전 검증과 제한된 재수정]]
- [[논문-아티클/aces-agentic-continuous-evaluation-of-skills|Evaluating Skills, Not Just Agents: Agentic Continuous Evaluation of Skills (ACES)]]
- [[논문-아티클/algorithmically-establishing-trust-in-evaluators|Algorithmically Establishing Trust in Evaluators]]
- [[논문-아티클/context-fails-first-agent-reliability|AI Agents Do Not Fail Alone: The Context Fails First]]
- [[논문-아티클/harness2|Harness²: 실행 하네스의 재귀적 개선과 JobBench 파일럿]]
- [[논문-아티클/hyperagents|Hyperagents]]
- [[논문-아티클/jev-as-a-judge-agent-evals|Jev-as-a-Judge for Agent Evals]]
- [[논문-아티클/karpathy-llm-wiki|LLM Wiki (Karpathy gist)]]
- [[논문-아티클/llm-agent-skill-memory-without-finetuning|LLM Agent Skill Memory without Finetuning (Procedural Memory)]]
- [[논문-아티클/llm-online-deanonymization|Large-scale online deanonymization with LLMs]]
- [[논문-아티클/new-sdlc-with-vibe-coding|The New SDLC with Vibe Coding]]
- [[논문-아티클/probe-process-based-hallucination-benchmark|PROBE: PROcess-Based BEnchmark for Hallucination Detection]]
- [[논문-아티클/procedural-graphs-self-evolving|Procedural Graphs: Self-Evolving Execution Structures for LLM Agents]]
- [[논문-아티클/reasoning-models-control-chains-of-thought|Reasoning Models Can Control Their Chains of Thought — 자기지시와 CoT 통제]]
- [[논문-아티클/skillzip-pro|SkillZip Pro: Execution-Aware Dynamic Compression of Progressively Loaded Skills for Self-Evolving Agents]]
- [[논문-아티클/unclejobs-llm-wiki-fork|LLM Wiki (unclejobs-ai fork, Korean addendum)]]
- [[논문-아티클/wikiskill|WikiSkill: Compiling Agent Experience into Persistent Knowledge for Skill Evolution]]
- [[논문-아티클/wisv-wireless-informed-semantic-verification|WISV: Wireless-Informed Semantic Verification for Distributed Speculative Decoding in Device-Edge LLM Inference]]

<span id="resources"></span>

## 자료 · 커뮤니티 · 경진대회

기술 자료와 공개 경진대회 안내.

- [[기타-리소스/ai-top-100|AI_TOP_100 (2026)]]
- [[기타-리소스/hada-claude-opus-5-5-prompting|GeekNews - Claude Opus 5.5 프롬프트 작성법]]
- [[기타-리소스/jina-ocr-v1-threads|Threads - Jina AI jina-ocr-v1 소개 게시물]]
- [[기타-리소스/tally-nova-2026-medical-ai-contest|N.O.V.A. 2026 대화형 의료 진단 AI 에이전트 개발 경진대회 신청 폼]]
- [[기타-리소스/wikidocs-325677|WikiDocs 325677]]

---

[[READING-GUIDE|주제별 읽기 가이드]]

