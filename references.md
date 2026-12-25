# 참고 자료와 출처

이 책은 안드레이 카파시(Andrej Karpathy)가 2025년과 2026년에 공개한 강의, 인터뷰, 블로그 글, 오픈소스 프로젝트를 주요 출발점으로 삼아 고등학교 3학년과 생물학과 1학년 눈높이에 맞게 다시 풀어 쓴 해설서입니다. 본문에서 특정 설명이나 사례를 참고한 자리에는 문장 끝에 링크를 달았으며 주요 학술 논문([Ouyang et al. 2022](https://arxiv.org/abs/2203.02155), [Dubey et al. 2024](https://arxiv.org/abs/2407.21783))은 해당 장 본문에 직접 인용했습니다. 이 페이지에는 본문 전체에서 참고한 카파시의 공개 영상, 글, 저장소를 시간순으로 정리했습니다.

---

## 강의와 인터뷰 영상

### Deep Dive into LLMs like ChatGPT (2025년 2월 5일)

Karpathy, A. (2025). *Deep Dive into LLMs like ChatGPT* [YouTube 영상]. https://www.youtube.com/watch?v=7xTGNNLPyMI

토큰화, 사전학습, 트랜스포머, 베이스 모델과 어시스턴트의 차이, 환각, 문맥 창, 도구 사용, 단계별 풀이와 강화학습의 원리를 설명할 때 핵심 기준으로 삼은 강의입니다.

- 00:00:00 전체 강의의 문제의식 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=0s))
- 00:01:47 FineWeb과 Common Crawl 데이터 정제 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=107s))
- 00:10:36 바이트 쌍 인코딩과 토큰화 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=636s))
- 00:10:59 1차원 기호열로서의 텍스트 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=659s))
- 00:14:01 사전학습 데이터의 규모 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=841s))
- 00:16:02 다음 토큰 예측과 확률분포 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=962s))
- 00:23:20 트랜스포머 내부 계산 구조 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=1400s))
- 00:32:21 GPT-2와 현대 모델의 규모 비교 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=1941s))
- 00:49:01 인터넷의 손실 압축으로서의 베이스 모델 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=2941s))
- 00:54:30 학습 마감 시점 이후 사건과 가짜 이어 쓰기 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=3270s))
- 01:00:08 후속훈련과 어시스턴트로의 전환 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=3608s))
- 01:01:57 예시로 프로그래밍하기 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=3717s))
- 01:05:37 대화 규약과 특수 토큰 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=3937s))
- 01:11:06 InstructGPT와 사람 라벨러의 역할 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=4266s))
- 01:16:25 인간 라벨러 답변의 신경망 시뮬레이션 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=4585s))
- 01:41:45 모델의 자기 정체성 질문과 답변 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=6105s))
- 01:47:10 한 토큰당 계산량의 한계 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=6430s))
- 01:56:21 모델의 생각 시간과 코드 도구 활용 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=6981s))
- 01:58:11 점 세기와 철자 위치 문제 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=7091s))
- 02:02:07 가상의 이름 Orson Kovac과 환각 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=7327s))
- 02:05:45 Llama 3의 모른다고 말하기 훈련 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=7545s))
- 02:11:15 문맥 창과 매개변수 기억의 비유 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=7875s))
- 02:13:05 웹 검색 도구와 문맥 창 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=7985s))
- 02:19:59 학교 공부에 비유한 강화학습 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=8399s))
- 02:33:12 DeepSeek R1과 추론 모델 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=9192s))
- 03:09:26 에이전트와 사람의 감독 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11366s))
- 03:21:24 ChatGPT 입력창 뒤에서 일어나는 일 요약 ([링크](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=12084s))

### How I use LLMs (2025년 2월 27일)

Karpathy, A. (2025). *How I use LLMs* [YouTube 영상]. https://www.youtube.com/watch?v=EWvNQjAaOHw

일상과 공부에서 검색, 코드 실행, 추론 모드를 상황에 맞게 조합하는 실용적인 LLM 활용법을 다룬 영상입니다.

### Software Is Changing (Again) (2025년 6월 17일)

Karpathy, A. (2025). *Software Is Changing (Again)* [Y Combinator AI Startup School 기조강연, YouTube 영상]. https://www.youtube.com/watch?v=LCEmiRjPEtQ

소프트웨어 1.0, 2.0, 3.0의 전환, 자연어 프로그래밍, 아이언맨 슈트 비유, 자율성 슬라이더를 소개한 강연입니다.

### Andrej Karpathy: "We're summoning ghosts, not building animals" (2025년 10월 17일)

Patel, D. (2025). *Andrej Karpathy: "We're summoning ghosts, not building animals"* [인터뷰, YouTube 영상]. https://www.youtube.com/watch?v=lXUZvyajciY

에이전트의 10년 전망, 생물학적 지능과 LLM의 차이, AI 시대의 개인 교사와 지식으로 올라가는 경사로를 다룬 인터뷰입니다.

- 00:00:00 에이전트의 10년 전망 ([링크](https://www.youtube.com/watch?v=lXUZvyajciY&t=0s))
- 02:00:49 좋은 개인 교사의 역할 ([링크](https://www.youtube.com/watch?v=lXUZvyajciY&t=7249s))
- 02:02:34 지식으로 올라가는 경사로 ([링크](https://www.youtube.com/watch?v=lXUZvyajciY&t=7354s))

### Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI (2026년 3월 20일)

No Priors. (2026). *Skill Issue: Andrej Karpathy on Code Agents, AutoResearch, and the Loopy Era of AI* [인터뷰, YouTube 영상]. https://www.youtube.com/watch?v=kwSVtQ7dziU

의도 구현, 여러 에이전트를 통한 큰 작업 단위, AutoResearch와 에이전트형 연구 흐름을 다룬 인터뷰입니다.

- 00:00:00 코딩 동사의 변화와 의도 구현 ([링크](https://www.youtube.com/watch?v=kwSVtQ7dziU&t=0s))
- 00:03:40 여러 에이전트를 통한 큰 작업 단위 ([링크](https://www.youtube.com/watch?v=kwSVtQ7dziU&t=220s))
- 00:16:11 AutoResearch의 동기와 목표 ([링크](https://www.youtube.com/watch?v=kwSVtQ7dziU&t=971s))

---

## 블로그 글과 오픈소스 자료

### 개인 홈페이지

Karpathy, A. *Andrej Karpathy*. https://karpathy.ai/

### Power to the people: How LLMs flip the script on technology diffusion (2025년 4월 7일)

Karpathy, A. (2025). *Power to the people: How LLMs flip the script on technology diffusion*. https://karpathy.bearblog.dev/power-to-the-people/

대규모 언어 모델이 대기업이나 기관보다 일반 개인의 책상으로 먼저 퍼지며 기술 확산의 순서를 뒤집은 현상을 다룬 글입니다.

### Animals vs Ghosts (2025년 10월 1일)

Karpathy, A. (2025). *Animals vs Ghosts*. https://karpathy.bearblog.dev/animals-vs-ghosts/

진화로 자란 동물 지능과 텍스트 모방과 강화학습으로 호출된 LLM 지능의 근본적 차이를 정리한 글입니다.

### Verifiability (2025년 11월 17일)

Karpathy, A. (2025). *Verifiability*. https://karpathy.bearblog.dev/verifiability/

자동 채점과 검증 가능성이 AI 발전 속도와 자동화 범위를 결정하는 기준임을 설명한 글입니다.

### 2025 LLM Year in Review (2025년 12월 19일)

Karpathy, A. (2025). *2025 LLM Year in Review*. https://karpathy.bearblog.dev/year-in-review-2025/

RLVR의 부상, 들쭉날쭉한 지능, 바이브 코딩, 로컬 코딩 에이전트 등 2025년 LLM 생태계의 핵심 변화를 정리한 회고입니다.

### 오픈소스 프로젝트 nanochat (2025년 공개)

Karpathy, A. 오픈소스 저장소 *nanochat* [GitHub]. https://github.com/karpathy/nanochat

토큰화부터 사전학습, 미세조정, 대화 서비스까지 LLM 전체 제작 과정을 간결한 코드로 공개한 교육용 프로젝트입니다.

### 해설과 코드 microgpt (2026년 2월 12일)

Karpathy, A. (2026). 파이썬 200줄 해설 *microgpt*. https://karpathy.github.io/2026/02/12/microgpt/

외부 라이브러리 없이 순수 파이썬 200줄만으로 GPT의 학습과 추론 원리를 압축해 보여 준 글과 코드입니다.

### 오픈소스 프로젝트 autoresearch (2026년 3월)

Karpathy, A. 오픈소스 저장소 *autoresearch* [GitHub]. https://github.com/karpathy/autoresearch

`prepare.py`, `train.py`, `program.md` 세 파일만으로 AI 에이전트가 밤새 5분 단위 모델 실험을 자율 반복하는 오픈소스 프로젝트입니다.

### LLM Wiki (2026년 4월)

Karpathy, A. (2026). *LLM Wiki* [GitHub Gist]. https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f

원본 자료, LLM이 관리하는 마크다운 위키, 정리 규칙 파일의 세 층으로 지식을 꾸준히 축적하는 방식을 제안한 글입니다.

### Sequoia Ascent 2026 summary (2026년 4월 30일)

Karpathy, A. (2026). *Sequoia Ascent 2026 summary*. https://karpathy.bearblog.dev/sequoia-ascent-2026/

소프트웨어 3.0, 바이브 코딩과 에이전트 엔지니어링의 구분, 2025년 말 이후 에이전트 전환점을 정리한 대담 요약입니다.

### HackerTube (2026년 10월 31일)

Karpathy, A. (2026). *HackerTube*. https://karpathy.bearblog.dev/hacker-tube/

코드를 직접 타이핑하지 않고 Claude Code와의 대화만으로 두 시간 만에 맞춤형 영상 큐레이션 사이트를 만든 실제 사례를 기록한 글입니다.
