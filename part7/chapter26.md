# 26장. 잠긴 데이터를 여는 AI 바이오 생태계: 연합학습, 데이터 공장, 과학 에이전트

임상 3상 중단과 제조 품질 보류 같은 냉엄한 탈락의 이면에는 제약사마다 수십 년 동안 쌓아 올린 실패 실험 기록이 방대하게 잠들어 있습니다. ChatGPT나 Claude 같은 일반 대규모 언어 모델은 `Common Crawl`과 `FineWeb`처럼 공개 인터넷에 펼쳐진 수조 개 텍스트 토큰을 수집해 사전학습을 마쳤습니다. 그런데 똑같은 방식으로 신약 개발 AI를 훈련하려 들면 곧바로 단단한 벽에 부딪힙니다. 기업이 내부에 보관하는 실패 기록 중 상당수는 공개 자료에서 찾기 어렵기 때문입니다. 간 독성을 일으켜 전임상에서 탈락한 화합물 구조나 혈액 속에서 몇 분 만에 분해된 불안정한 제형 기록은 논문으로 나오지 않는 경우가 많습니다. 그렇다면 공개 학술 논문에 실린 화학 데이터만 긁어 모아 신약 AI를 훈련하면 해결될까요? 공개 자료에도 실패가 아예 없지는 않습니다. FDA는 2상과 3상에서 결과가 달라진 사례 22건을 모아 공개하기도 했습니다([FDA 사례집 22건](https://www.fda.gov/about-fda/reports/22-case-studies-where-phase-2-and-phase-3-trials-had-divergent-results)). 그럼에도 공개 문헌은 표적에 잘 붙거나 뚜렷한 약효를 낸 성공 사례에 치우치기 쉽습니다. 제약 산업이 이 데이터 고립을 풀기 위해 전개하는 해법은 연합학습과 독자 데이터 공장, 도메인 과학 에이전트라는 세 가지 축으로 갈라집니다.

---

## 공개 문헌의 생존자 편향과 제약 데이터의 고립

시험에 합격한 수험생의 수기만 주로 읽고 불합격 답안지는 드물게 접한 채 점수 산정 규칙을 추측하는 상황을 생각해 볼 수 있습니다. 합격 수기 위주로는 어디에서 치명적인 감점이 일어나는지 경계선을 정확히 그리기 어렵습니다. 신약 개발 데이터에서도 비슷한 왜곡이 생깁니다. 학술지는 표적 단백질에 강하게 결합했거나 동물 실험에서 종양 크기를 줄인 긍정적 결과를 우선 출판하는 경향이 있습니다. 합성 수율이 바닥을 치거나 심장 독성 신호가 터져 프로젝트가 접힌 음의 결과(negative result) 중 일부는 학술지에 실리지 못하고 회사 내부 실험 노트에 남습니다. 통계학과 데이터 과학에서는 이처럼 살아남은 성공 사례 쪽으로 표본이 쏠려 현실의 실패 분포가 가려지는 왜곡을 생존자 편향(survivorship bias)이라고 부릅니다. 생존자 편향에 치우친 공개 문헌만으로 ADMET 예측 모델을 학습하면 모델은 독성 절벽과 용해도 장벽을 과소평가할 수 있습니다. 실패 데이터 없이는 경계선을 제대로 배우기 어렵습니다. 독성 예측 모델이 안전한 약물과 위험한 화합물을 정교하게 가르려면 성공 분자만큼 수많은 실패 분자의 정량 측정값이 필요합니다. 그렇다고 제약사가 막대한 연구비를 들여 얻은 실패 데이터를 경쟁사도 볼 수 있는 공개 저장소에 풀어 놓을 수는 없습니다. 실패한 화학 골격 하나만 노출되어도 어떤 표적 주머니를 공략하는지와 합성 전략, 특허 회피 방향까지 드러날 수 있습니다. 결국 각 제약사는 화학 공간의 좁은 조각만 내부에 보관한 고립된 데이터 섬을 이룹니다.

---

## 원자료를 모으지 않고 학습을 나누는 연합학습

그렇다면 서로 경쟁하는 여러 제약사가 기밀 화합물 구조와 독성 표를 한곳에 모으지 않으면서 하나의 신약 예측 AI를 함께 키워 낼 수 있을까요? 해법은 원자료를 중앙에 모으는 기존 방식을 뒤집는 데서 출발합니다. 각 기관의 원자료를 한곳으로 옮기지 않고 각 자료로 모델을 따로 학습한 뒤 그 결과인 가중치 업데이트(weight update)만 합쳐 공통 모델을 갱신하는 분산 훈련 방식이 연합학습(federated learning)입니다. 참여 기관이 원자료를 직접 공유하지 않으면서 여러 기관의 학습 패턴이 반영된 모델 개선을 도모할 수 있습니다. 실제 산업 플랫폼에서는 각 기관의 자체 환경과 신뢰할 수 있는 제3자 호스팅 환경을 결합해 운영하기도 합니다([담당자 인터뷰](https://www.corrdyn.com/podcasts/data-in-biotech/ep-52-aliza-apple-eli-lilly-tunelab/)).

제약 산업에서는 이 연합학습 원리가 글로벌 협업 플랫폼으로 구체화되었습니다. 일라이 릴리(Eli Lilly)는 2025년 9월 9일 `Lilly TuneLab`을 공개했습니다([릴리 출시 발표](https://investor.lilly.com/news-releases/news-release-details/lilly-launches-tunelab-platform-give-biotechnology-companies)). 이 플랫폼은 연합학습에 `NVIDIA FLARE`를 쓰며([NVIDIA FLARE 사용](https://blogs.nvidia.com/blog/lilly-ai-factory-live/)) 릴리가 축적한 데이터로 훈련한 ADME 및 독성 예측 모델을 바이오텍이 활용할 수 있게 설계했습니다. 한국의 에이비엘바이오(ABL Bio, [에이비엘바이오 공지](https://www.ablbio.com/kr/company/news_view/1098?keyword=))와 동아에스티(Dong-A ST, [동아에스티 참여 발표](https://www.donga-st.com/html/news_detail.php?bo_table=board_news&wr_id=624))가 참여를 발표한 때는 2026년 12월입니다. 물론 연합학습이 만능 열쇠는 아닙니다. 참여 기관마다 세포주 종류나 시약 농도, 독성 판정 단위가 다르면 가중치 업데이트가 서로 엇갈려 모델 정확도가 흔들립니다. 그래서 보안 설계만큼 참여 기업들이 측정 규격과 품질 기준을 맞추는 표준화 약속이 중요합니다. 아래 애니메이션은 여러 기관의 원자료를 한곳에 모으지 않고 학습 업데이트만 중앙으로 모아 공통 신약 예측 모델을 갱신하는 연합학습의 원리를 보여 줍니다.

<iframe src="../assets/animations/ch16-federated-learning-pharma.html" title="원자료를 한곳에 모으지 않고 공통 신약 AI 모델을 갱신하는 연합학습 원리" loading="lazy" style="display:block;width:100%;height:580px;margin:1.5em 0 1em;border:0">

![원자료를 한곳에 모으지 않고 공통 신약 AI 모델을 갱신하는 연합학습 원리](../assets/animations/ch16-federated-learning-pharma.png)

</iframe>

---

## AI 학습에 맞춘 독자 실험 데이터 공장

연합학습으로 여러 제약사의 과거 데이터를 간접 결합하더라도 한 가지 근본적인 한계는 풀리지 않은 채 놓여 있습니다. 제약사 창고에 20년 동안 쌓인 과거 실험 기록은 애초에 AI 훈련을 염두에 두고 찍어 낸 균일한 자료가 아닙니다. 어떤 프로젝트는 옛 장비로 측정했고 어떤 화합물은 인기 표적 주변에만 치우쳐 있습니다. 실험자마다 완충액 조건과 판독 기준이 달라 잡음이 섞인 경우도 많습니다. 그렇다면 과거의 조각난 실험 노트를 모으는 데 머무르지 않고 처음부터 AI용 실험 데이터를 대량 생산하는 공장을 지으면 어떨까요? 이 질문에서 두 번째 해법이 출발했습니다. 바로 독자 실험 데이터 공장(data factory)입니다. 다중 종 서열 정렬을 활용한 `GPN-MSA` 사례가 보여 주듯 생물학 AI에서는 매개변수 크기보다 편향이 적은 고품질 학습 데이터 설계가 정확도를 크게 좌우합니다. 자동화 DMTA 바이오파운드리의 설계-합성-시험-분석 순환 원리를 초대형 데이터 제조로 확장한 접근입니다. 균일한 규격의 데이터 생산 인프라 자체가 핵심 자산이 됩니다.

이 데이터 공장 전략을 대표하는 기업이 미국의 테레이 테라퓨틱스(Terray Therapeutics)입니다. 전통적인 의약화학 실험실에서는 연구원이 수천 개 화합물의 결합력을 재는 데도 몇 달이 걸립니다. 테레이는 초소형 마이크로어레이 칩 위에 수많은 저분자 화합물을 고밀도로 배치했습니다. 그 위에서 표적 단백질과의 상호작용을 병렬로 읽어 들이는 독자 플랫폼 `EMMI`를 구축했습니다. 테레이는 `EMMI`로 분자와 표적 사이의 상호작용을 250억 건 이상 측정했고 매달 10억 건 이상을 추가한다고 밝혔습니다. 2026년 12월 발표한 시리즈 C 투자액 1억 5,700만 달러는 Apandion이 주도하고 NVIDIA 등이 참여한 전체 투자액입니다([테레이 시리즈 C 발표](https://www.terraytx.ai/news/terray-series-c-157million/)). 최전선 AI 바이오 경쟁에서 GPU 속도만큼 결정적인 무기는 정량적 독자 실험 데이터입니다. 다만 데이터를 많이 모아도 애초에 어떤 분자와 표적을 골랐는지에 따라 결과가 치우칠 수 있으므로 설계 범위의 편향을 늘 함께 점검해야 합니다.

---

## 공공 규제 데이터베이스와 환자 유전체를 잇는 과학 에이전트

분자 독성 예측 모델과 대량 결합 데이터가 갖추어져도 연구자 앞에는 또 하나의 병목이 서 있습니다. 어떤 질병의 어떤 유전자를 표적으로 삼아야 임상에서 성공할지 가설을 세우는 일입니다. 수만 편의 논문과 공공 임상 기록, 환자 유전체 데이터를 하나의 논리로 엮어 내야 합니다. 문맥 엔지니어링과 외부 도구 호출을 결합한 `GeneAgent`와 `DeepRare` 같은 개별 연구가 발표되었고 바이오 개발자 생태계에서도 `ClinicalTrials.gov`, `openFDA`, `ChEMBL` 같은 공공 데이터베이스를 MCP(Model Context Protocol) 도구로 에이전트에 직접 연결하는 시도가 이어지고 있습니다. 모델이 오래된 매개변수 기억으로 임상 번호나 허가 이력을 추측하지 않고 공식 기록과 표준 식별자를 문맥 창에 곧바로 불러오게 하려는 설계입니다. 이와 별도로 2026년 12월 앤트로픽(Anthropic)은 과학 에이전트 가설 탐색 프로젝트 `Claude Conjectures`를 공개했습니다. 여기서 에이전트가 검토 대상으로 내놓은 가설은 약 6만 개였고 사람은 그중 약 2천 개를 살펴 270개를 추렸습니다([Claude Conjectures 보고서 3쪽](https://assets.claude.com/2f8597c2309bb90e3d0ff585508583bc4a045f3b.pdf#page=3)). `FRIDGE` 등 네 개에는 이미 예비 실험 근거가 있었습니다. 앤트로픽이 발표한 학계 검증 연구 지원 한도는 1억 달러입니다([앤트로픽 프로젝트 발표](https://www.anthropic.com/conjectures)). 디지털 에이전트가 수많은 가설 후보를 빠르게 제안할 수는 있습니다. 그러나 그것을 과학적 사실로 확정하는 판정자는 여전히 피펫과 세포 배양 접시 앞의 실험입니다.

공개 문헌을 넘어 제약사의 비공개 자산과 실제 환자 유전체, spatial transcriptomics로 연구를 연결하는 움직임도 다양합니다. 2026년 12월 에디슨 사이언티픽(Edison Scientific)과 일라이 릴리는 여러 해에 걸쳐 특정 연구 업무를 맡을 과학 에이전트를 함께 개발하기로 했습니다([에디슨 발표](https://edisonscientific.com/news/edison-announces-agreement-with-eli-lilly)). 병원에서 모인 환자 유전체와 spatial transcriptomics 자료를 분석하는 연구도 보고되었습니다. 한국의 희귀질환 유전체 진단 기업 쓰리빌리언(3billion)이 밝힌 12만 건은 회사가 보유한 환자 유전체 자료의 규모이며 `MODIFINDER` 연구진은 문헌을 읽고 어떤 유전자가 다른 유전자의 작용에 영향을 줄 수 있는지 추론했습니다([쓰리빌리언 발표](https://cms.3billion.io/3billion-neurips-2026-modifinder-ai-drug-discovery-2/)). `IntelliRVL` 연구진은 유방암 환자 138명의 spatial transcriptomics 자료로 세포 표면 표적에 순위를 매기고 점수와 무진행생존 사이의 연관성을 분석했습니다([SABCS 초록 P4-9-27](https://sabcs.org/events/2026/poster-session-4-2/)). 미국 예일대 연구진의 특허출원은 유전자를 발현량에 따라 나열한 정보와 자연어로 적은 정보를 함께 사용해 전사체를 분석하는 방법을 다룹니다([US20260377660A1](https://patents.google.com/patent/US20260377660A1/en)). 세 가지 산업 해법과 관련 사례들을 한 표에 정리하면 각 전략이 겨냥하는 병목이 또렷하게 비교됩니다(**표26-1**).

**표 26-1. AI 바이오 데이터 장벽 해법과 산업 생태계 대표 사례.**

| 전략 축 | 핵심 작동 원리 | 해결하는 데이터 병목 | 대표 사례 |
|---|---|---|---|
| 연합학습 | 여러 기관의 원자료를 한곳에 모으지 않고 학습 결과를 합쳐 공통 모델을 갱신합니다 | 제약사 간 원자료 공유 우려와 실패 데이터 분산 | Eli Lilly TuneLab(2025년 출시 [릴리 출시 발표](https://investor.lilly.com/news-releases/news-release-details/lilly-launches-tunelab-platform-give-biotechnology-companies), NVIDIA FLARE [NVIDIA FLARE 사용](https://blogs.nvidia.com/blog/lilly-ai-factory-live/)), 2026년 12월 에이비엘바이오([공지](https://www.ablbio.com/kr/company/news_view/1098?keyword=))와 동아에스티([발표](https://www.donga-st.com/html/news_detail.php?bo_table=board_news&wr_id=624)) 참여 |
| 독자 데이터 공장 | 초고속 표준 실험 플랫폼으로 AI 학습용 정량 데이터를 자체 생산합니다 | 과거 실험 기록의 규격 불일치와 공개 문헌 편향 | Terray Therapeutics EMMI(누적 250억 건 이상 측정, 월 10억 건 이상 추가, Apandion 주도 총 1억 5,700만 달러 투자, [테레이 발표](https://www.terraytx.ai/news/terray-series-c-157million/)) |
| 공개 데이터베이스 연결과 가설 탐색 | ClinicalTrials.gov, openFDA, ChEMBL 등 공공 데이터베이스 연결과 별도로 AI 가설 탐색을 수행합니다 | 문헌 분산과 환각 위험, 디지털 가설의 실험 검증 연결 | 공공 DB MCP 도구 연결; 별도로 Anthropic Claude Conjectures(약 6만 개 제안, 약 2천 개 검토, 270개 선정, 지원 한도 1억 달러, [보고서 3쪽](https://assets.claude.com/2f8597c2309bb90e3d0ff585508583bc4a045f3b.pdf#page=3)) |
| 연구 협력, 문헌 추론과 오믹스 분석 | 특정 연구 업무 에이전트 협력, 문헌 유전자 상호작용 추론, spatial transcriptomics 순위 분석, 자연어 결합 전사체 분석 출원 | 내부 R&D 업무 자동화, 문헌과 오믹스 해석 연결 | 에디슨-릴리 과학 에이전트 협력([에디슨 발표](https://edisonscientific.com/news/edison-announces-agreement-with-eli-lilly)), 쓰리빌리언 MODIFINDER 문헌 추론([쓰리빌리언 발표](https://cms.3billion.io/3billion-neurips-2026-modifinder-ai-drug-discovery-2/)), IntelliRVL spatial transcriptomics 연구(에이전트 분류 유보, [SABCS 초록 P4-9-27](https://sabcs.org/events/2026/poster-session-4-2/)), 예일대 출원([US20260377660A1](https://patents.google.com/patent/US20260377660A1/en)) |

결국 AI 바이오 생태계는 공개 웹 텍스트를 무작정 긁어 모으던 초기 언어 모델과 다른 궤도로 진화했습니다. 연합학습은 원자료를 한곳에 모으지 않고 공통 모델을 함께 갱신하게 합니다. 전용 데이터 공장은 표준 규격으로 대량 실험 데이터를 직접 생산합니다. 도메인 과학 에이전트는 공공 데이터베이스 조회와 가설 선별을 돕고 실험 검증으로 넘깁니다(**그림26-2**). 원자료를 분산 보관하며 공통 ADME 및 독성 예측 모델을 함께 키우는 연합학습 구조는 데이터 보안을 기술 설계 안에 녹여 낸 대표 사례입니다(**그림26-1**). 이제 시선을 같은 그림의 오른쪽 (b) 패널로 옮겨 보아야 합니다. AI 모델과 유전체 기술이 제약사 서버를 나와 병원 진료실로 건너가면 전혀 다른 시험대가 열립니다. 채혈한 혈액 속 유리 DNA의 메틸화 패턴에서 암 신호를 찾는 다중암 선별검사가 FDA 승인을 받았다는 뉴스 앞에서 우리는 무엇을 따져 물어야 할까요? 분자 신호 검출과 환자 사망률 감소는 별개입니다. 그 사이에 네 계단의 엄격한 임상 근거 사다리가 놓여 있습니다. 이 진단 한계와 약물감시, 그리고 실제 자료 앞에서 AI 출력을 검산하는 실전 습관이 연구실 밖 생명과학의 신뢰를 좌우하는 기준이 됩니다.

![연합학습 원리와 다중암 액체생검의 4단계 임상 근거 사다리](../assets/figures/ch16_fig02_federated_learning_and_liquid_biopsy_v3.png)

**그림 26-1. 연합학습 원리와 다중암 액체생검의 4단계 임상 근거 사다리.** (a) 연합학습에서 각 기관은 원자료를 한곳에 모으지 않고 모델을 함께 학습하며 실제 플랫폼(Lilly TuneLab, NVIDIA FLARE)은 제3자 호스팅 환경과 결합해 운영하기도 합니다([담당자 인터뷰](https://www.corrdyn.com/podcasts/data-in-biotech/ep-52-aliza-apple-eli-lilly-tunelab/)). (b) 혈중 유리 DNA 메틸화 신호 검출([FDA Galleri 설명](https://www.fda.gov/medical-devices/recently-approved-devices/galleri-p260005)), 민감도와 특이도, 위양성 관리, 미확인 단계인 장기 사망률 감소로 올라가는 다중암 액체생검의 4단계 근거 사다리. 암 신호를 찾는 선별검사가 사망률을 낮추는지는 별도로 확인해야 합니다([Sasieni et al. 2026](https://doi.org/10.1056/NEJMoa2505723)).

![잠긴 제약 데이터와 공개 자료 편향을 다루는 AI 바이오 3대 해법의 통합 흐름](../assets/figures/ch26_fig02_locked_pharma_data_three_solutions_v3.png)

**그림 26-2. 잠긴 제약 데이터와 공개 자료 편향을 다루는 AI 바이오 3대 해법의 통합 흐름.** 제약사 내부에 잠긴 실패 기록과 공개 자료에 성공 사례가 치우칠 수 있는 병목([FDA 사례집 22건](https://www.fda.gov/about-fda/reports/22-case-studies-where-phase-2-and-phase-3-trials-had-divergent-results))을 연합학습(일라이 릴리 TuneLab, NVIDIA FLARE), 자동화 wet lab 공장(테레이 EMMI 누적 250억 건 이상, Apandion 주도 총 1억 5,700만 달러 투자, [테레이 시리즈 C 발표](https://www.terraytx.ai/news/terray-series-c-157million/)), 공공 데이터베이스 연결과 별도의 가설 탐색(Claude Conjectures 약 6만 개 제안, 약 2천 개 검토, 270개 선정, [Claude Conjectures 보고서 3쪽](https://assets.claude.com/2f8597c2309bb90e3d0ff585508583bc4a045f3b.pdf#page=3))으로 나누어 신약 모델 갱신과 wet lab 검증으로 잇는 생태계 구조. 사람이 읽은 가설과 후속 검토를 위해 선정한 가설은 수가 다르며 선정한 가설 중 네 개에는 이미 예비 실험 근거가 있었습니다.
