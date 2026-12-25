# 16장. 임상시험, 제조 품질, 규제, 그리고 AI 바이오 산업 생태계

13장부터 15장까지 우리는 AI가 표적을 찾고 분자 구조를 설계하며 센트럴 도그마 각 단계의 신약 모달리티를 어떻게 넓히고 있는지 살펴보았습니다. 그런데 분자생물학 실험실에서 완벽해 보이던 후보물질이 실제 환자 치료제로 허가받기까지는 세 가지 독립된 현실 관문을 모두 넘어야 합니다. 첫째는 통계적으로 유의한 임상 효능 입증, 둘째는 환자가 장기간 견딜 수 있는 안전성과 내약성, 셋째는 공장에서 매번 똑같은 순도와 품질로 대량 생산할 수 있는 제조 품질 관리입니다. 이 세 관문 가운데 어느 하나라도 통과하지 못하면 수년의 연구와 막대한 투자에도 허가가 보류되거나 개발이 중단됩니다. 또한 신약을 만드는 바이오 산업은 공개 인터넷 문서를 자유롭게 긁어 모으는 언어 모델 산업과 달리 실패한 실험과 독성 자료가 기업 비밀로 잠겨 있는 특수한 데이터 생태계 위에서 돌아갑니다. 최근에는 이 기밀 데이터를 안전하게 지키며 공동 AI 모델을 키우는 연합학습과 환자 유전체 기반 에이전트가 새로운 산업 표준으로 떠오르고 있습니다. 아울러 AI 기반 다중암 액체생검의 승인과 미승인 약물의 온라인 오남용 감시는 생명과학도가 마주할 임상 근거 판독과 사회적 책임을 직접 일깨워 줍니다. 이 마지막 장에서는 임상 실패와 제조 불발 사례, FDA 신속심사 제도와 기술이전 구조, 연합학습과 도메인 에이전트 생태계, 그리고 진단 한계와 약물감시 윤리를 차례로 정리합니다.

---

## 임상 효능, 안전성, 제조 품질의 세 독립 관문

신약 허가의 첫 번째 관문은 임상시험 시작 전에 미리 못 박아 둔 1차 평가지표(primary endpoint, 이 약이 진짜 효과가 있는지 판정하는 가장 핵심적인 단일 척도)를 위약이나 기존 치료 대비 통계적으로 유의하게 달성하는 일입니다. 2026년 10월 30일 아큐멘 파마슈티컬스(Acumen Pharmaceuticals)는 초기 알츠하이머병 환자 대상 항체 후보 사비르네투그(Sabirnetug)의 임상 2상(`ALTITUDE-AD`)에서 18개월 시점의 인지 및 일상기능 지표(`iADRS`)가 위약 대비 1차 평가지표를 달성하지 못해 임상 개발 중단을 발표했습니다 ([링크](https://www.drugs.com/clinical_trials/acumen-pharmaceuticals-announces-topline-results-phase-2-altitude-ad-clinical-trial-sabirnetug-22668.html)). 효능 목표를 통과하더라도 두 번째 관문인 안전성과 내약성(tolerability, 환자가 부작용을 견디며 약을 계속 복용할 수 있는 정도)이 발목을 잡을 수 있습니다. 2026년 12월 제논 파마슈티컬스(Xenon Pharmaceuticals)의 경구용 우울증 후보 아제투칼너(Azetukalner)는 임상 3상(`X-NOVA2`)에서 6주 시점 우울 척도(`HAMD-17`) 1차 평가지표를 성공적으로 충족했으나 높은 중도탈락률과 안전성 의문이 함께 제기되며 시장과 의료계의 면밀한 검토를 받았습니다 ([링크](https://www.dailypolitical.com/2026/12/18/xenon-pharmaceuticals-depression-drug-meets-phase-3-goals-but-safety-questions-remain.html)). 세 번째 관문은 생명과학 전공 학생이 종종 간과하지만 실제 허가 심사에서 효능만큼 결정적인 의약품 제조 및 품질관리 기준(CMC, Chemistry, Manufacturing, and Controls 및 cGMP)입니다. 2026년 12월 18일 FDA는 한사 바이오파마(Hansa Biopharma)의 신장이식용 항체 분해 효소 임리피다제(Imlifidase) 허가 신청에 대해 보완요구서한(CRL, Complete Response Letter)을 발행해 승인을 거절했습니다 ([링크](https://www.inkl.com/news/imlifidase-kidney-transplant-drug-misses-fda-approval-over-problems-at-a-third-party-manufacturing-plant-not-its-clinical-data)). FDA는 임상 안전성이나 효능 데이터에는 아무런 결함을 제기하지 않았고 추가 임상시험도 요구하지 않았으며 오직 위탁생산 공장의 cGMP 제조 품질 결함 때문에 승인을 보류했습니다 ([링크](https://www.inkl.com/news/imlifidase-kidney-transplant-drug-misses-fda-approval-over-problems-at-a-third-party-manufacturing-plant-not-its-clinical-data)). 아무리 뛰어난 분자 기전과 완벽한 임상 3상 통계를 갖추어도 환자에게 투여될 주사액 한 병 한 병을 오염 없이 균일한 역가로 생산할 공정이 입증되지 않으면 의약품이 될 수 없습니다. 한편 생명을 위협하는 중증 질환에 기존 치료 대안이 부족할 때 규제 기관은 심사 절차를 앞당기는 신속 제도를 운영하며 패스트트랙(Fast Track, 개발 초기 빈번한 FDA 협의와 순차 제출), 혁신치료제 지정(Breakthrough Therapy, 초기 임상에서 현저한 개선 시 집중 지원), 우선심사(Priority Review, 표준 10개월 심사 기간을 6개월로 단축), 신속 IND 시범 프로그램(TrialBlazer)이 대표적입니다 (**표16-1**).

**표 16-1. 신약 허가의 주요 실패 관문과 FDA 신속 제도의 실제 사례.**

| 구분 | 핵심 개념 | 뜻과 판정 기준 | 2026년 실제 사례 |
|---|---|---|---|
| 효능 실패 | 1차 평가지표 미달 | 사전 등록한 핵심 임상 지표에서 대조군 대비 통계적 차이를 못 낸 경우입니다 | Acumen Sabirnetug 알츠하이머 2상 중단 |
| 중간 중단 | 무익성 분석(Futility) | 시험을 끝까지 이어 가도 목표 달성 가능성이 극히 낮아 조기 종료하는 절차입니다 | AstraZeneca Volrustomig 이중항체 3상 중단 |
| 안전성 장벽 | 내약성과 중도탈락, 안전성 보류 | 효능이 있어도 부작용이 크거나 심각한 이상반응이 나오면 등록 중단이나 용량 재평가를 거칩니다 | GSK ADC 3상 5건 등록 중단, Xenon 우울증 3상 안전성 검토 |
| 제조 품질 실패 | CMC와 cGMP 결함 | 임상 데이터와 무관하게 생산 공장의 품질 기준 미달로 허가가 거절되는 경우입니다 | Hansa Imlifidase 위탁생산 공장 결함으로 FDA CRL |
| 규제 가속 제도 | Fast Track, Priority Review | 중증 및 희귀 질환에서 심사 기간을 단축하거나 순차 제출을 허용하는 제도입니다 | 에이비엘바이오 ABL503 패스트트랙, Merck-Moderna Intismeran 우선심사 |

---

## 바이오 기술이전 구조와 산업 생태계의 분업

신약 하나가 임상 3상과 글로벌 허가까지 완주하려면 수천억 원에서 조 단위의 자금과 전 세계 병원 임상시험 네트워크가 필요합니다. 초기 표적 발굴과 신기술 모달리티에 강한 바이오텍(biotech) 기업이 전임상이나 임상 1, 2상까지 위험을 감수해 개념증명을 마친 뒤, 대규모 임상 3상과 글로벌 판매망을 갖춘 다국적 빅파마(Big Pharma)에 권리를 넘기는 분업이 바로 기술이전(licensing deal)입니다. 기술이전 기사에 "총 47억 달러 규모"나 "최대 8억 8,000만 달러 계약" 같은 큰 숫자가 실릴 때 학생은 그 돈이 계약 당일 통장에 한꺼번에 입금되는 것이 아님을 정확히 읽어야 합니다. 계약 금액은 세 층으로 나뉩니다. 계약 체결 직후 되돌려 주지 않는 선급금(upfront payment), 임상 1, 2, 3상 진입과 규제 허가처럼 정해진 이정표를 통과할 때마다 나누어 받는 마일스톤(milestone), 그리고 실제 제품이 시판된 뒤 매년 순매출의 일정 비율을 받는 경상기술료인 로열티(royalty)입니다. 2026년 12월 한국의 아리바이오(AriBio)는 경구용 알츠하이머병 후보 `AR1001`의 글로벌 임상 3상 결과를 발표한 뒤 중국 푸싱제약(Fosun Pharma)의 옵션 행사로 글로벌 독점 판권 본계약을 체결했으며 계약 구조 역시 추가 선급금과 개발 및 허가 단계별 마일스톤, 상업화 이후 별도 판매 로열티로 짜여 있습니다 ([링크](https://www.pharmnews.com/news/articleView.html?idxno=309141)). 15장의 코렐리아 AI와 입센의 8억 8,000만 달러 ADC 계약 역시 선급금과 개발 및 상업화 마일스톤, 단계별 로열티가 합산된 최대 규모입니다. 기술이전은 막대한 실패 위험을 단계별로 나누어 짊어지면서 혁신 기술이 환자에게 도달하도록 돕는 바이오 산업의 핵심 금융이자 연구 분업 장치입니다 (**그림16-1**).

![신약 허가의 세 독립 관문과 바이오 기술이전 가치 분배 구조](../assets/figures/ch16_fig01_clinical_gates_cmc_licensing.png)

**그림 16-1. 신약 허가의 세 독립 관문과 바이오 기술이전 가치 분배 구조.** (a) 임상 효능 1차 평가지표(Sabirnetug 실패), 안전성과 내약성(GSK ADC 보류와 Xenon 검토), 제조 품질 CMC/cGMP(Imlifidase 위탁생산 공장 결함으로 CRL)의 세 직렬 관문 가운데 하나만 닫혀도 최종 허가가 불발되는 구조와 패스트트랙 및 우선심사 가속 제도. (b) 초기 바이오텍에서 글로벌 빅파마로 권리가 이어질 때 선급금(Upfront), 임상 및 허가 단계별 마일스톤(Milestone), 시판 후 매출 연동 로열티(Royalty)로 위험과 보상이 나뉘는 기술이전 구조(아리바이오 AR1001, Corellia-Ipsen 사례).

---

## 연합학습, 독자 데이터 공장, 그리고 도메인 에이전트 생태계

6장에서 일반 언어 모델이 공개 웹 문서 수조 토큰을 모아 사전학습하는 과정을 살펴보았습니다. 신약 개발 AI가 직면한 가장 큰 벽은 정작 모델이 가장 필요로 하는 고품질 화학 구조별 독성, 실패한 전임상, 실패한 임상 데이터가 인터넷에 공개되어 있지 않고 각 제약사의 사내 서버에 기밀로 잠겨 있다는 점입니다. 이 데이터 고립 문제를 풀기 위해 2026년 AI 바이오 산업에서는 세 가지 해법이 뚜렷하게 자리 잡았습니다. 첫째는 원본 데이터를 회사 밖으로 내보내지 않고 모델의 학습 가중치만 안전하게 합치는 연합학습(federated learning)입니다. 일라이 릴리는 엔비디아의 연합학습 프레임워크 `NVIDIA FLARE` 위에 자사 수십 년 R&D 데이터로 훈련한 ADME 및 독성 예측 AI 모델을 올린 협업 플랫폼 `Lilly TuneLab`을 열었고 2026년 12월 한국의 에이비엘바이오 ([링크](https://www.pharmnews.com/news/articleView.html?idxno=309270))와 동아에스티 ([링크](https://en.sedaily.com/market/2026/12/24/dong-a-st-joins-eli-lillys-ai-drug-discovery-platform))가 잇따라 합류해 자사 후보물질 기밀을 지키면서도 글로벌 빅파마 수준의 예측 모델을 활용하는 협력 구조에 참여했습니다. 둘째는 아예 처음부터 AI 학습에 최적화한 대규모 표준 실험 데이터를 자체 생산하는 데이터 공장 전략으로, 테레이 테라퓨틱스(Terray Therapeutics)는 수십억 건의 분자 표적 상호작용 데이터를 직접 생성하는 `EMMI` 플랫폼으로 2026년 12월 엔비디아 등이 참여한 1억 5,700만 달러 투자를 유치했습니다 ([링크](https://www.biospace.com/business/terray-takes-home-157m-in-nvidia-backed-series-c-to-boost-ai-drug-discovery-platform)). 셋째는 병원 유전체 데이터와 공개 논문, 공공 규제 데이터베이스를 AI 에이전트로 엮어 연구자의 가설 수립과 검증을 돕는 도메인 에이전트 생태계입니다. 2026년 12월 앤트로픽(Anthropic)은 클로드 에이전트들이 공개 유전체, 단백질 구조, 문헌을 두 달간 탐색해 추려 낸 270개의 미검증 생물학 가설 목록 `Claude Conjectures`(새로운 RNA 유도 DNA 절단 효소 후보군 `FRIDGE`와 인간 뇌 미탐구 유전자 가설 포함)을 공개하면서 학계 연구자들이 이를 실제 wet lab에서 시험하도록 최대 1억 달러의 연구비 지원 프로그램을 내놓았습니다 ([링크](https://qz.com/anthropic-ai-biology-catalog-grants-conjectures-121826)). 같은 달 일라이 릴리는 과학 에이전트 `Kosmos`를 개발한 에디슨 사이언티픽(Edison Scientific)과 자사 비공개 데이터를 활용한 문헌 검토, 데이터 분석, 분자 발굴 다년 협력을 맺었습니다 ([링크](https://www.mobihealthnews.com/news/edison-scientific-eli-lilly-partner-develop-ai-agents-drug-discovery)). 한국에서도 희귀질환 유전체 진단 기업 쓰리빌리언(3billion)이 12만 건 이상의 환자 유전체 데이터와 분산된 생명과학 논문을 연결해 유전적 조절인자와 신규 치료 표적을 찾는 AI 에이전트 `모디파인더(ModiFinder)`를 `NeurIPS 2026`에서 공개했고 ([링크](https://www.venturesquare.net/1133909/)), 지니너스(Geninus)는 공간 다중오믹스 기반 AI 표적 플랫폼 `IntelliRVL`을 ([링크](https://www.financialcontent.com/article/bizwire-2026-12-7-geninus-to-present-research-findings-on-ai-powered-drug-target-discovery-platform-intellirvl-at-sabcs-2026)), 예일대학교는 자연어로 전사체 분석을 수행하는 AI 시스템 특허 `US20260377660A1`을 공개했습니다 ([링크](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20260377660A1)). 이 흐름은 2장과 9장에서 다룬 에이전트와 문맥 엔지니어링이 이제 연구실 개인 노트를 넘어 제약 산업의 표준 연구 인프라로 확장되었음을 보여 줍니다. 아래 애니메이션은 여러 제약사의 사내 서버에 기밀 데이터를 잠근 채 모델 가중치 업데이트만 중앙으로 모아 공통 신약 예측 모델을 함께 개선하는 연합학습의 작동 원리를 보여 줍니다.

<iframe src="../assets/animations/ch16-federated-learning-pharma.html" title="기밀 실험 데이터를 지키며 공통 신약 AI 모델을 학습하는 연합학습 원리" loading="lazy" style="display:block;width:100%;height:580px;margin:1.5em 0 1em;border:0">

![기밀 실험 데이터를 지키며 공통 신약 AI 모델을 학습하는 연합학습 원리](../assets/animations/ch16-federated-learning-pharma.png)

</iframe>

---

## 액체생검의 진단 한계, 약물감시 AI, 그리고 생명과학자의 사회적 책임

AI와 유전체 기술이 병원 진료실과 일상으로 가까워질수록 기술의 승인 소식 뒤에 숨은 과학적 한계와 윤리적 책임을 읽어 내는 눈이 절실해집니다. 2026년 12월 15일 FDA는 그레일(GRAIL)의 혈액 검사 `Galleri`를 50세 이상 성인 대상 최초의 다중암 조기진단(MCED) 액체생검(liquid biopsy, 혈액 속에 떠다니는 암세포 유래 DNA 조각과 메틸화 패턴을 기계학습으로 분석해 조직 절개 없이 암 신호를 찾는 검사)으로 승인했습니다 ([링크](https://medcitynews.com/2026/12/grail-galleri-multi-cancer-detection-screening-fda-approval-liquid-biopsy-gral/)). 피 한 번 뽑아 50종 이상의 암 신호와 원발 장기 위치까지 추정한다는 소식은 큰 기대를 모았지만 의학계에서는 실제 암 사망률을 낮추는지 입증하는 장기 추적 근거와 위양성(false positive, 암이 없는데 positive 판정 신호가 나와 불필요한 정밀 검사와 불안을 유발하는 오류) 및 조기 암 민감도 한계에 대한 냉정한 논의가 동시에 이어졌습니다 ([링크](https://phys.org/news/2026-12-fda-blood-cancers-caveats-effectiveness.html)). 혈액에서 암 신호를 검출할 수 있다는 분석 타당성, 실제 환자를 찾아내는 민감도와 특이도, 그리고 그 검사가 궁극적으로 환자의 생명을 구한다는 사망률 감소 입증은 서로 다른 단계의 근거입니다 (**그림16-2**). 한편 AI는 신약이 허가되기 전후의 사회적 안전망을 감시하는 도구로도 활용됩니다. 2026년 펜실베이니아대학교 연구진은 아직 FDA 승인을 받지 않은 임상 3상 비만 후보물질 레타트루타이드에 관한 레딧(Reddit) 게시물과 댓글 약 15만 건(이용자 약 4만 명)을 대규모 언어 모델로 분석해 *JAMA Network Open*에 발표했습니다 ([링크](https://www.sciencedaily.com/releases/2026/12/261209060250.htm)). 정식 허가 전인데도 수천 명이 비공식 회색시장에서 미승인 제제를 구해 투여하고 있었고 임상시험 보고와 달리 오히려 식욕과 허기가 늘었다는 의외의 이상반응 패턴이 실사용 데이터(RWD, Real-World Data) 약물감시(pharmacovigilance) 분석으로 드러났습니다. 같은 시기 인도 대법원은 2026년 12월 승인된 임상시험 밖에서 자폐 스펙트럼 장애 아동에게 과학적 근거 없이 시술되던 줄기세포 치료를 전면 중단시키고 엄격한 규제 감독을 명령했습니다 ([링크](https://www.thehindu.com/sci-tech/health/stem-cell-therapy-for-autism-what-the-supreme-court-wants-the-government-to-stop-and-why-explained/article71829772.ece)). 1장의 책상 위에서 시작한 AI와 생명과학의 공부는 결국 세포와 유전자, 분자 구조, 대규모 언어 모델, 자동화 바이오파운드리를 지나 살아 있는 환자의 안전과 근거 기반 의학으로 귀결됩니다. 앞으로 어떤 새로운 모델 이름과 혁신 신약 모달리티가 쏟아지더라도 1차 원문과 임상 근거를 직접 대조하고 단순 기준선과 통계적 잡음을 따지며 과장된 기대와 미검증 치료 앞에서 과학적 원칙을 지키는 태도가 AI 시대 생명과학도를 가장 단단하게 세워 줄 것입니다.

![연합학습 기반 제약 AI 협업 구조와 다중암 액체생검의 4단계 임상 근거 사다리](../assets/figures/ch16_fig02_federated_learning_and_liquid_biopsy.png)

**그림 16-2. 연합학습 기반 제약 AI 협업 구조와 다중암 액체생검의 4단계 임상 근거 사다리.** (a) 각 제약사(일라이 릴리, 에이비엘바이오, 동아에스티 사례)가 기밀 화합물과 독성 실험 데이터를 잠긴 사내 서버에 보관한 채 모델 가중치 업데이트만 중앙 집계 서버로 모아 공통 ADME 및 독성 예측 모델을 고도화하는 연합학습(Lilly TuneLab과 NVIDIA FLARE) 구조. (b) 혈중 ctDNA 신호 검출(분석 타당성), 민감도와 특이도, 위양성 관리, 장기 사망률 감소 입증으로 올라가는 다중암 액체생검(GRAIL Galleri)의 4단계 근거 사다리.
