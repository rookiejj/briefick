// Calendar Events — 캘린더 전용 알려진 이벤트 / 정기 매크로 / 어닝·IPO·컴퍼런스
//
// 데이터 분류:
//   - recurring: 정기 패턴 (매주, 월N번째요일 등) → 렌더 시 다음 발생일 자동 계산
//   - fixed:     구체 날짜 1회성 이벤트 (어닝·IPO·컴퍼런스 등 일정 알려진 것)
//
// 다일 윈도우 이벤트는 시작·종료일을 별도 fixed 항목 두 개로 등록할 것
// (예: 'X 윈도우 시작' + 'X 마감'). 윈도우 안 모든 날짜에 채우는 dateRanges는
// 동일 항목이 연속 반복되어 노이즈가 커지므로 폐기.
//
// 카테고리(cat): earnings·ipo·policy·product·conf·macro·other
// 중요도(impact): 1(low) ~ 3(high)
//
// 자동 갱신 정책: 새 fixed 이벤트는 자동 갱신 에이전트가 update.js와 별개로 추가 가능.
// recurring 패턴은 사람이 직접 변경 (Fed 일정 변경 등). 모든 시각은 KST 기준.

const recurring = [
  // === 미국 매크로 (정기) ===
  { cat:'macro', impact:1, title:'미국 주간 신규 실업수당',
    schedule:{type:'weekly', dow:4} }, // 매주 목요일 (KST 21:30)
  { cat:'macro', impact:3, title:'미국 NFP 비농업 고용 보고서',
    schedule:{type:'monthly_nth_dow', n:1, dow:5} }, // 매월 첫째 금요일
  { cat:'macro', impact:2, title:'미국 ADP 민간 고용',
    schedule:{type:'monthly_nth_dow', n:1, dow:3} }, // 매월 첫째 수요일
  { cat:'macro', impact:1, title:'미국 ISM 제조업 PMI',
    schedule:{type:'monthly_business_day', n:1} }, // 매월 첫 영업일
  { cat:'macro', impact:1, title:'미국 ISM 서비스 PMI',
    schedule:{type:'monthly_business_day', n:3} }, // 매월 셋째 영업일
  { cat:'macro', impact:1, title:'미국 NFIB 소기업 낙관지수',
    schedule:{type:'monthly_nth_dow', n:2, dow:2} }, // 매월 둘째 화요일
  { cat:'macro', impact:2, title:'미국 미시간대 소비자심리·인플레 기대 1차',
    schedule:{type:'monthly_nth_dow', n:2, dow:5} }, // 매월 둘째 금요일 (잠정)
  { cat:'macro', impact:1, title:'미국 필라델피아 연준 제조업지수',
    schedule:{type:'monthly_nth_dow', n:3, dow:4} }, // 매월 셋째 목요일
  { cat:'macro', impact:1, title:'미국 미시간대 소비자심리 확정',
    schedule:{type:'monthly_nth_dow', n:4, dow:5} }, // 매월 넷째 금요일 (확정)
  { cat:'macro', impact:2, title:'미국 컴퍼런스보드 소비자신뢰지수',
    schedule:{type:'monthly_nth_dow', n:4, dow:2} }, // 매월 넷째 화요일경
  { cat:'macro', impact:1, title:'미국 NY 엠파이어 스테이트 제조업지수',
    schedule:{type:'monthly_nth_dow', n:3, dow:1} }, // 매월 셋째 월요일경 (15일 전후)
  { cat:'macro', impact:1, title:'미국 달라스 연준 제조업지수',
    schedule:{type:'monthly_last_dow', dow:1} }, // 매월 마지막 월요일

  // === 한국 매크로 (정기) ===
  { cat:'macro', impact:2, title:'한국 수출입 잠정',
    schedule:{type:'monthly_day', day:1} }, // 매월 1일
  { cat:'macro', impact:1, title:'한국 수출입 확정',
    schedule:{type:'monthly_day', day:15} }, // 매월 15일

  // === 글로벌 정기 ===
  { cat:'macro', impact:1, title:'중국 차이신 PMI',
    schedule:{type:'monthly_day', day:5} }, // 매월 5일경
];

// 향후 60일 알려진 1회성 이벤트들 (KST 날짜)
// 주의: 자동 갱신 에이전트가 새 정보 발견 시 여기에 추가 가능. 지난 이벤트는 정리 안 해도 무방
//       (렌더 시 오늘 이후만 자동 표시).
const fixed = [
  // === 5월 매크로 ===
  { cat:'policy', impact:3, title:'美·이란 14개항 양해각서 응답 마감', date:'2026-05-08', desc:'5/6 백악관 보도 48시간 윈도우·호르무즈 통항 정상화 단일 분기점' },
  { cat:'macro', impact:3, title:'미국 4월 NFP 비농업 고용', date:'2026-05-08', desc:'4월 고용 시그널·5/14 CPI 직전 매크로' },
  { cat:'macro', impact:2, title:'중국 4월 CPI·PPI', date:'2026-05-11', desc:'주말 시프트로 월요일 발표' },
  { cat:'macro', impact:3, title:'미국 4월 CPI', date:'2026-05-12', desc:'BLS 8:30 ET·근원 CPI MoM 컨센 +0.3%·헤드라인 YoY +3.7% 추정' },
  { cat:'macro', impact:2, title:'미국 4월 PPI', date:'2026-05-13', desc:'근원 PPI 동반 발표' },
  { cat:'macro', impact:2, title:'유로존 1Q GDP 1차', date:'2026-05-14' },
  { cat:'policy', impact:3, title:'트럼프-시진핑 베이징 정상회담 (1일차)', date:'2026-05-14', desc:'이란·호르무즈 단일 의제·관세·희토류 후순위·Musk/Cook/Fink/Huang CEO 동행' },
  { cat:'policy', impact:3, title:'트럼프-시진핑 베이징 정상회담 (2일차)', date:'2026-05-15', desc:'AI 리스크·안전 프레임 첫 등장 가능성·SpaceX/Apple/BlackRock/NVIDIA CEO 동행' },
  { cat:'policy', impact:2, title:'트럼프 베이징 출국 + 메가캡 CEO 동행', date:'2026-05-13', desc:'Musk·Tim Cook·Larry Fink·Jensen Huang 동행 발표' },
  { cat:'earnings', impact:2, title:'BABA Q4 FY26 실적', date:'2026-05-13', desc:'장전 발표·알리바바 클라우드 AI 모멘텀', tickers:['BABA'] },
  { cat:'policy', impact:2, title:'트럼프 이란 평화 응답 거부', date:'2026-05-10', desc:'5/7 14개항 안 응답에 \'TOTALLY UNACCEPTABLE\' - 호르무즈 의제 정상회담 톱 부상' },
  { cat:'macro', impact:2, title:'아람코 Q1 실적·CEO 공급 차질 경고', date:'2026-05-10', desc:'나세르 \'수 주 이상 차질 시 2027년까지 정상화 불가\' 단일 경고' },
  { cat:'earnings', impact:2, title:'AMAT Q2 FY26 실적', date:'2026-05-14', desc:'장후 발표·반도체 장비 사이클·HBM 수요', tickers:['AMAT'] },
  { cat:'macro', impact:2, title:'미국 4월 소매판매', date:'2026-05-15', desc:'소비 모멘텀 핵심 지표' },
  { cat:'macro', impact:1, title:'미국 4월 산업생산', date:'2026-05-15' },
  { cat:'macro', impact:1, title:'미국 5월 미시간대 소비자심리 1차', date:'2026-05-16' },
  { cat:'macro', impact:2, title:'미국 4월 주택착공·건축허가', date:'2026-05-19' },
  { cat:'macro', impact:2, title:'일본 1Q GDP 1차 추정', date:'2026-05-18', desc:'BOJ 6월 회의 가이드 후방 지표' },
  { cat:'macro', impact:3, title:'4/29-30 FOMC 의사록 공개', date:'2026-05-21', desc:'5월 회의 톤·6월 회의 가이드' },
  { cat:'macro', impact:2, title:'미국 4월 신규주택판매', date:'2026-05-26' },
  { cat:'macro', impact:1, title:'미국 5월 컴퍼런스 보드 소비자신뢰지수', date:'2026-05-27' },
  { cat:'macro', impact:2, title:'한국 BOK 5월 금융통화위원회', date:'2026-05-28', desc:'기준금리 결정' },
  { cat:'macro', impact:3, title:'미국 1Q GDP 2차 추정', date:'2026-05-29' },
  { cat:'macro', impact:3, title:'미국 4월 PCE 물가', date:'2026-05-30', desc:'Fed 선호 인플레 지표' },

  // === 6월 매크로 ===
  { cat:'macro', impact:3, title:'미국 5월 NFP 비농업 고용', date:'2026-06-05', desc:'5월 첫 금요일' },
  { cat:'macro', impact:3, title:'미국 5월 CPI', date:'2026-06-11' },
  { cat:'macro', impact:2, title:'미국 5월 PPI', date:'2026-06-12', desc:'근원 PPI 동반 발표' },
  { cat:'macro', impact:2, title:'미국 5월 소매판매', date:'2026-06-17', desc:'전월·전년·근원 동시 발표·소비 모멘텀 핵심 지표' },
  { cat:'macro', impact:3, title:'6월 FOMC 결과·점도표·SEP', date:'2026-06-18', desc:'KST 오전 3시·기준금리 결정 + 분기 경제전망' },
  { cat:'policy', impact:1, title:'미국 노예해방일 준틴스 (휴장)', date:'2026-06-19', desc:'NYSE·Nasdaq 휴장' },
  { cat:'macro', impact:2, title:'미국 5월 기존주택판매', date:'2026-06-22' },
  { cat:'macro', impact:3, title:'MSCI 6월 분기 리뷰·한국 비중', date:'2026-06-23', desc:'한국 패시브 유입·외국인 플로 단일 분기점' },
  { cat:'macro', impact:2, title:'미국 5월 신규주택판매', date:'2026-06-24' },
  { cat:'macro', impact:3, title:'미국 1Q GDP 확정치', date:'2026-06-25', desc:'3차 추정' },
  { cat:'earnings', impact:2, title:'마이크론 FQ3 실적', date:'2026-06-25', desc:'장후 발표·HBM·DDR5 수요 점검대', tickers:['MU'] },
  { cat:'macro', impact:3, title:'미국 5월 PCE 물가', date:'2026-06-26', desc:'Fed 선호 인플레 지표' },
  { cat:'other', impact:3, title:'캐나다 CPSP 잠수함 60조 우협 발표 윈도우', date:'2026-06-30', desc:'한화오션·HD현대중공업 vs 獨 TKMS 양자 결전' },

  // === 5월 어닝 ===
  { cat:'earnings', impact:3, title:'AMD Q1 2026 실적', date:'2026-05-05', desc:'장후 발표·MI450 캐파·OpenAI 6GW + Meta 6GW 주문', tickers:['AMD'] },
  { cat:'earnings', impact:2, title:'PLTR Q1 2026 실적', date:'2026-05-04', desc:'매출 +85%·미 상업 +133%·FY26 +71% 가이던스', tickers:['PLTR'] },
  { cat:'earnings', impact:2, title:'MSTR Q1 2026 실적', date:'2026-05-05', desc:'장후 발표·세일러 BTC 주간 매수 일시 중단 후 결과', tickers:['MSTR'] },
  { cat:'earnings', impact:2, title:'DIS Q2 FY26 실적', date:'2026-05-06', desc:'장전 발표·신임 D\'Amaro 첫 콜·매출 $24.8B·EPS $1.49 컨센', tickers:['DIS'] },
  { cat:'earnings', impact:2, title:'UBER Q1 2026 실적', date:'2026-05-06', desc:'장전 발표·매출 $13.27B·EPS $0.71·총예약 $52~53.5B 컨센', tickers:['UBER'] },
  { cat:'earnings', impact:2, title:'CRWV Q1 2026 실적', date:'2026-05-07', desc:'장후 발표·컨센 매출 $1.97B +100%·EPS -$0.89·옥션 ±17% 변동성', tickers:['CRWV'] },
  { cat:'earnings', impact:2, title:'TTD Q1 2026 실적', date:'2026-05-07', desc:'장후 5pm ET·매출 $678M·EBITDA $195M 가이던스·Publicis 후폭풍 점검', tickers:['TTD'] },
  { cat:'earnings', impact:1, title:'MCHP Q1 FY26 실적', date:'2026-05-07', desc:'장후 발표·EPS $0.50·매출 $1.26B 컨센', tickers:['MCHP'] },
  { cat:'earnings', impact:2, title:'WMT Q1 FY27 실적', date:'2026-05-15', desc:'관세 영향·소비 건전성 점검대', tickers:['WMT'] },
  { cat:'earnings', impact:2, title:'HD Q1 2026 실적', date:'2026-05-19', tickers:['HD'] },
  { cat:'earnings', impact:1, title:'TGT Q1 2026 실적', date:'2026-05-21', tickers:['TGT'] },
  { cat:'earnings', impact:3, title:'NVDA Q1 FY27 실적', date:'2026-05-20', desc:'장후 D-Day·컨센 매출 $78.5B +78% YoY·Rubin 풀프로덕션', tickers:['NVDA'] },
  { cat:'earnings', impact:1, title:'CRM Q1 FY27 실적', date:'2026-05-28', tickers:['CRM'] },
  { cat:'earnings', impact:1, title:'COST Q3 FY26 실적', date:'2026-05-29', tickers:['COST'] },
  { cat:'earnings', impact:2, title:'Cisco Q3 FY26 실적', date:'2026-05-13', desc:'장후 발표·AI 네트워킹 모멘텀', tickers:['CSCO'] },
  { cat:'earnings', impact:1, title:'Palo Alto Q3 FY26 실적', date:'2026-05-26', desc:'CyberArk 통합 효과·5/19에서 연기', tickers:['PANW'] },
  { cat:'earnings', impact:1, title:'Snowflake Q1 FY27 실적', date:'2026-05-22', tickers:['SNOW'] },
  { cat:'earnings', impact:2, title:'LOW Q1 2026 실적', date:'2026-05-21', desc:'TGT와 동일일', tickers:['LOW'] },
  { cat:'earnings', impact:1, title:'TJX Q1 2026 실적', date:'2026-05-22', tickers:['TJX'] },
  { cat:'earnings', impact:2, title:'한화에어로스페이스 Q1 콜', date:'2026-05-06', desc:'Q1 5.75조·OP 6,389억 +21% 베이스', tickers:['012450'] },

  // === 한국 어닝·이벤트 ===
  { cat:'earnings', impact:2, title:'카카오 Q1 실적', date:'2026-05-08', tickers:['035720'] },
  { cat:'earnings', impact:2, title:'NAVER Q1 실적', date:'2026-05-08', tickers:['035420'] },
  { cat:'earnings', impact:1, title:'삼성SDI Q1 실적', date:'2026-05-12', tickers:['006400'] },

  // === IPO·펀딩 ===
  { cat:'ipo', impact:3, title:'SpaceX S-1 정식 제출 윈도우 시작', date:'2026-05-15', desc:'5/15~5/22, 6/8 로드쇼' },
  { cat:'ipo', impact:3, title:'SpaceX S-1 제출 마감', date:'2026-05-22' },
  { cat:'ipo', impact:3, title:'SpaceX 로드쇼 시작', date:'2026-06-08', desc:'6/11 리테일 투어, 6/18~30 프라이싱' },
  { cat:'ipo', impact:3, title:'Anthropic $40~50B 라운드 마감 추정', date:'2026-05-14', desc:'$850~900B 밸류, 5월 보드 미팅' },
  { cat:'ipo', impact:2, title:'Cerebras IPO 프라이싱 추정', date:'2026-05-22', desc:'CBRS, $35B+ 밸류, $3B+ 조달', tickers:['CBRS'] },

  // === 컴퍼런스·신제품 ===
  { cat:'conf', impact:3, title:'OpenAI Dev Day 2026 (예상)', date:'2026-05-15', desc:'GPT-5.5 라인업·Codex 확장' },
  { cat:'conf', impact:3, title:'Microsoft Build 2026', date:'2026-05-19', desc:'Azure AI·Copilot·Foundry' },
  { cat:'conf', impact:3, title:'Google I/O 2026', date:'2026-05-20', desc:'Gemini·Android·TPU 8세대' },
  { cat:'conf', impact:2, title:'NVIDIA Computex 키노트', date:'2026-05-19', desc:'대만 컴퓨텍스 본 행사' },
  { cat:'conf', impact:3, title:'Apple WWDC 2026', date:'2026-06-08', desc:'iOS 27·macOS·Gemini-Siri 차세대 (~6/12)' },
  { cat:'product', impact:3, title:'SpaceX Starship V3 첫 비행', date:'2026-05-19', desc:'18:30 ET Starbase Pad 2·Flight 12·Raptor 3' },
  { cat:'ipo', impact:3, title:'SpaceX S-1 공개 가시화', date:'2026-05-20', desc:'Fortune 5/15 \"as soon as Wednesday May 20\"' },
  { cat:'macro', impact:2, title:'中 4월 산업생산·소매판매·고정자산투자', date:'2026-05-19', desc:'NBS 발표·관세 영향 단일 점검' },

  // === 신제품 출시 ===
  { cat:'product', impact:2, title:'NVIDIA Blackwell Ultra 출하 본격화', date:'2026-05-26', desc:'B300 양산 램프' },
  { cat:'product', impact:2, title:'Apple iPhone 17 Air 단종 결정 발표 추정', date:'2026-05-08', desc:'판매 부진 보도', tickers:['AAPL'] },

  // === 기타 정책·매크로 이벤트 ===
  { cat:'policy', impact:3, title:'OPEC+ 5월 정례 회의', date:'2026-05-05', desc:'UAE 탈퇴 발효 후 첫 회의' },
  { cat:'policy', impact:1, title:'한국 어린이날 (휴장)', date:'2026-05-05', desc:'KOSPI 휴장' },
  { cat:'policy', impact:1, title:'미국 메모리얼 데이 (휴장)', date:'2026-05-26', desc:'NYSE·Nasdaq 휴장' },
  { cat:'policy', impact:2, title:'EU 디지털시장법(DMA) 추가 라운드 결정', date:'2026-05-22' },

  // === 7월 매크로 ===
  { cat:'macro', impact:3, title:'미국 6월 NFP 비농업 고용', date:'2026-07-02', desc:'독립기념일 관측 휴장 전 목요일로 앞당겨 발표' },
  { cat:'policy', impact:1, title:'미국 독립기념일 관측 (휴장)', date:'2026-07-03', desc:'NYSE·Nasdaq 휴장 (7/4 토요일)·채권시장 7/2 조기 마감' },
  { cat:'macro', impact:3, title:'6월 FOMC 의사록 공개', date:'2026-07-08', desc:'6/16-17 회의 톤·향후 금리 인하 경로 가이드' },
  { cat:'macro', impact:2, title:'중국 6월 CPI·PPI', date:'2026-07-09', desc:'NBS 발표·내수 물가·디플레 우려 점검' },
  { cat:'macro', impact:3, title:'미국 6월 CPI', date:'2026-07-14', desc:'BLS 8:30 ET·6월 FOMC 후 첫 인플레 확인대' },
  { cat:'macro', impact:2, title:'중국 6월 무역수지', date:'2026-07-14', desc:'수출입·관세 영향 단일 점검' },
  { cat:'macro', impact:2, title:'미국 6월 PPI', date:'2026-07-15', desc:'근원 PPI 동반 발표' },
  { cat:'macro', impact:3, title:'중국 Q2 GDP·6월 산업생산·소매판매', date:'2026-07-15', desc:'NBS 분기 성장률 + 월간 활동지표 동시 발표' },
  { cat:'macro', impact:2, title:'미국 6월 소매판매', date:'2026-07-16', desc:'소비 모멘텀 핵심 지표' },
  { cat:'macro', impact:3, title:'한국 BOK 7월 금융통화위원회', date:'2026-07-16', desc:'기준금리 결정·물가 3%대 부담 속 분기점' },
  { cat:'macro', impact:2, title:'한국 Q2 GDP 속보치', date:'2026-07-23', desc:'한국은행 잠정 성장률' },
  { cat:'macro', impact:3, title:'7월 FOMC 결과', date:'2026-07-30', desc:'KST 오전 3시·기준금리 결정 (7월은 점도표·SEP 없음)' },
  { cat:'macro', impact:3, title:'미국 6월 PCE 물가', date:'2026-07-31', desc:'Fed 선호 인플레 지표' },

  // === Q2 어닝 시즌 ===
  { cat:'earnings', impact:2, title:'Delta 항공 Q2 실적 (어닝 시즌 킥오프)', date:'2026-07-10', desc:'항공 여객 수요 벨웨더·실적 시즌 비공식 개막', tickers:['DAL'] },
  { cat:'earnings', impact:2, title:'JPMorgan Q2 실적 (어닝 시즌 개막)', date:'2026-07-14', desc:'장전 발표·대형 은행 일제 시작', tickers:['JPM'] },
  { cat:'earnings', impact:2, title:'TSMC Q2 실적', date:'2026-07-16', desc:'AI 반도체 수요·HBM·파운드리 가이던스', tickers:['TSM'] },
  { cat:'earnings', impact:2, title:'Netflix Q2 실적', date:'2026-07-16', desc:'장후 발표·구독·광고 성장 점검', tickers:['NFLX'] },
  { cat:'earnings', impact:2, title:'Tesla Q2 실적', date:'2026-07-22', desc:'장후 발표·인도량·마진·로보택시 진척', tickers:['TSLA'] },
  { cat:'earnings', impact:3, title:'빅테크 Q2 어닝 주간 (MSFT·GOOGL·META·AMZN·AAPL)', date:'2026-07-29', desc:'7월 마지막 주 메가캡 집중 발표·AI CAPEX 점검대' },

  // === 8월 매크로 ===
  { cat:'policy', impact:3, title:'한국 반도체특별법 시행', date:'2026-08-11', desc:'대통령 직속 반도체산업경쟁력강화특별위원회 신설·클러스터 산업기반시설 조성비 50~100% 국고 지원·수도권 외 지역 우선 배려' },
  { cat:'macro', impact:3, title:'미국 7월 CPI', date:'2026-08-12', desc:'BLS 8:30 ET·7월 FOMC 후 첫 인플레 확인대·연내 금리 경로 가름' },
  { cat:'macro', impact:2, title:'미국 7월 PPI', date:'2026-08-13', desc:'근원 PPI 동반·CPI 다음날 생산자물가 크로스체크' },
  { cat:'macro', impact:2, title:'미국 7월 소매판매', date:'2026-08-14', desc:'소비 모멘텀·서비스 vs 재화 지출 분기' },
  { cat:'macro', impact:3, title:'7월 FOMC 의사록 공개', date:'2026-08-19', desc:'7/29-30 회의 토론 내용·9월 인하 여부 단서' },
  { cat:'macro', impact:3, title:'한국 BOK 8월 금융통화위원회', date:'2026-08-27', desc:'기준금리 결정·이창용 총재·잭슨홀 워시 데뷔와 겹치는 이벤트 정렬 분기점' },
  { cat:'policy', impact:2, title:'트럼프 이란 경제 D-Day 세부 제재 발표', date:'2026-08-25', desc:'Bessent 재무장관 예고 역대 최강 이란 제재·유가·지정학 프리미엄 트리거' },
  { cat:'conf',  impact:3, title:'잭슨홀 연준 심포지엄 개막', date:'2026-08-27', desc:'캔자스시티 연준 주최·각국 중앙은행 총재·Warsh 신임 의장 첫 연설 예정' },
  { cat:'conf',  impact:3, title:'Warsh 잭슨홀 첫 기조연설', date:'2026-08-28', desc:'신임 연준 의장 금리 경로 시그널·9월 인하 여부 방향타·시장 최대 이벤트' },
  { cat:'macro', impact:3, title:'미국 7월 PCE 물가', date:'2026-08-28', desc:'Fed 선호 인플레 지표·잭슨홀 전날 사전 점검' },
  { cat:'other', impact:3, title:'현대차 인베스터 데이', date:'2026-08-26', desc:'HMGMA 가동 이후 첫 투자자 컨퍼런스·중장기 EV·하이브리드 전략 공개' },
  { cat:'policy', impact:3, title:'이재명 필리조선소 방문·명명식', date:'2026-08-26', desc:'필라델피아 한화 필리조선소·스테이트 오브 메인호 명명식 축사·MASGA 프로젝트 본격화' },
  { cat:'macro', impact:2, title:'미국 7월 산업생산·설비가동률', date:'2026-08-15', desc:'제조업 시황·설비 활용률 지표' },
  { cat:'macro', impact:2, title:'미국 8월 미시간대 소비자심리 1차', date:'2026-08-15', desc:'소비자 기대 인플레·심리 지표' },
  { cat:'macro', impact:2, title:'일본 Q2 GDP 1차 추정', date:'2026-08-18', desc:'BOJ 9월 회의 가이드 후방 지표' },
  { cat:'macro', impact:2, title:'미국 8월 S&P 마킷 PMI 1차', date:'2026-08-21', desc:'제조업·서비스 PMI 1차 추정' },
  { cat:'macro', impact:2, title:'미국 7월 신규주택판매', date:'2026-08-25', desc:'주택시장 모멘텀 지표' },
  { cat:'macro', impact:2, title:'중국 7월 산업생산·소매판매·고정자산투자', date:'2026-08-15', desc:'중국 경기 모멘텀·부양책 효과 확인' },
  { cat:'macro', impact:2, title:'미국 7월 주택착공·건축허가', date:'2026-08-19', desc:'주택 신규 공급 사이클·건축 자재 후방 수요' },
  { cat:'product', impact:2, title:'OpenAI ChatGPT 광고 개시 (EEA·스위스)', date:'2026-08-25', desc:'Free·Go 티어 대화 흐름 컨텍스추얼 광고·소비자 매출화 첫 크랙' },
  { cat:'other', impact:2, title:'DeepSeek V4-Pro 가격 인상 발효', date:'2026-08-17', desc:'V4-Pro 아웃풋 3.96달러/1M(4배+)·V4-Flash 1.32달러(약 4배)·프론티어 랩 CAPA 크런치' },
  { cat:'policy', impact:3, title:'파라마운트·워너 인수 TRO 만료', date:'2026-08-18', desc:'캘리포니아 연방법원 12개 주 검찰총장 반독점 소송·1,110억달러 합병 예비 판결 임박·6/4/2027 미클로즈 시 70억달러 배상' },
  { cat:'policy', impact:3, title:'미국 캐나다 Section 338 관세 50% 발효', date:'2026-08-19', desc:'다수 캐나다 상품 대상 50% 신규 관세 발효·홈디포·건자재·소매 마진 헤드윈드' },
  { cat:'macro', impact:3, title:'MSCI 8월 리밸런싱 발표', date:'2026-08-26', desc:'MSCI 한국지수 신규 편입·삭제 결정·LG이노텍 등 편입 후보 종목 패시브 자금 유입 트리거' },
  { cat:'conf', impact:3, title:'JP모건 아시아 테크 투어·삼성 IR', date:'2026-08-20', desc:'JP모건 연례 아시아 테크 투어 삼성전자 참여·씨티 2026 코리아 인베스터 컨퍼런스 동참·반도체 대장주 반등 트리거' },
  { cat:'policy', impact:3, title:'미 재무부 장기 국채 buyback 확대 시행', date:'2026-09-09', desc:'buyback 한도 20억달러→40억달러+ 2배 확대·9/9~11/4 시행·30년물 -9bp 반락 트리거·달러 약세·크립토 랠리 트리거' },
  { cat:'earnings', impact:3, title:'앤트로픽 Q2 매출 116억달러 공개', date:'2026-08-19', desc:'OpenAI Q2 67억달러 매출 첫 역전·밸류 6,500억달러 급등·모건스탠리 골드만 JPM 가을 IPO 준비' },
  { cat:'policy', impact:3, title:'잭슨홀 심포지엄 개막·워시 첫 기조연설', date:'2026-08-28', desc:'캔자스시티 연준 연례 심포지엄·워시 신임 의장 첫 기조연설·매파 기조 후퇴 여부 분기점·연내 인하 경로 방향타' },
  { cat:'earnings', impact:3, title:'SK하이닉스 40조원 자사주 소각 발표', date:'2026-08-19', desc:'국내 상장사 역대 최대 규모 주주환원 프로그램·유통주식 감소 서사·목요일 +12.7% 폭등 트리거' },

  { cat:'macro', impact:3, title:'한국은행 8월 금통위', date:'2026-08-27', desc:'이창용 총재 기준금리 결정·워시 잭슨홀 톤 대응·한미 금리차 조정 여부 분기점' },
  { cat:'conf', impact:2, title:'CRM·DELL·MRVL·CRWD 실적 발표 주간', date:'2026-08-27', desc:'8/26 CRM·HPQ·CRWD, 8/27 DELL·MRVL·ADSK·DG 실적·엔터프라이즈 SW·반도체 카타리스트' },

  // === 9월 매크로 ===
  { cat:'policy', impact:1, title:'미국 노동절 (휴장)', date:'2026-09-07', desc:'NYSE·Nasdaq 휴장·Labor Day 관측 휴일' },
  { cat:'macro', impact:2, title:'미국 8월 ADP 민간 고용', date:'2026-09-03', desc:'첫째 목요일·NFP 전 노동시장 스캔' },
  { cat:'macro', impact:3, title:'미국 8월 NFP 비농업 고용', date:'2026-09-04', desc:'8월 첫째 금요일·9월 FOMC 앞 노동시장 최종 확인대' },
  { cat:'macro', impact:2, title:'미국 8월 ISM 제조업 PMI', date:'2026-09-01', desc:'8월 매크로 시즌 개막' },
  { cat:'macro', impact:2, title:'미국 8월 ISM 서비스 PMI', date:'2026-09-03', desc:'서비스 부문 활동 지표' },
  { cat:'macro', impact:2, title:'중국 8월 CPI·PPI', date:'2026-09-09', desc:'디플레이션 압력 여부·중국 부양책 강도 시그널' },
  { cat:'macro', impact:3, title:'미국 8월 CPI', date:'2026-09-10', desc:'BLS 8:30 ET·9월 FOMC 전 최종 인플레 확인대' },
  { cat:'macro', impact:2, title:'미국 8월 PPI', date:'2026-09-11', desc:'근원 PPI 동반 발표' },
  { cat:'macro', impact:3, title:'9월 FOMC 결과', date:'2026-09-17', desc:'KST 오전 3시·점도표·SEP 동반 발표·연내 인하 경로 최종 확정' },
  { cat:'macro', impact:2, title:'중국 8월 NBS 제조업 PMI', date:'2026-08-31', desc:'매월 말일 발표·9월 FOMC 앞 중국 매크로 시그널' },
  { cat:'macro', impact:2, title:'한국 8월 무역수지', date:'2026-09-01', desc:'산업통상자원부·수출 증감률·반도체 수출 방향 확인' },
  { cat:'macro', impact:2, title:'한국 8월 CPI', date:'2026-09-02', desc:'통계청·근원 CPI YoY·한은 통화정책 시그널' },
  { cat:'macro', impact:1, title:'미국 NFIB 8월 소기업 낙관', date:'2026-09-08', desc:'둘째 화요일·중소기업 심리 지수·노동시장 세부 시그널' },
  { cat:'macro', impact:2, title:'미국 9월 미시간대 소비자심리 1차', date:'2026-09-12', desc:'둘째 금요일·소비자 기대 인플레·연말 소비 모멘텀 시그널' },
  { cat:'ipo', impact:3, title:'Anthropic IPO 로드쇼 시작 관측', date:'2026-09-15', desc:'프라이머리 밸류 9,650억달러·세컨더리 1조달러대·Morgan Stanley·Goldman·JPMorgan 3사 북러너·9월 말~10월 초 나스닥 상장 목표' },
  { cat:'policy', impact:2, title:'OPEC+ 9월 정례회의', date:'2026-09-06', desc:'감산 결정 관측 대기·이란·미국 응수 확대 국면·유가 90달러대 유지 배경' },
  { cat:'macro', impact:2, title:'미국 8월 소매판매', date:'2026-09-16', desc:'BEA 8:30 ET·소비 모멘텀 지표·FOMC 결과 하루 전' },
  { cat:'macro', impact:2, title:'미국 8월 산업생산', date:'2026-09-16', desc:'Fed 발표·설비가동률 동반·산업 경기 시그널' },
  { cat:'macro', impact:2, title:'중국 8월 산업생산·소매판매·FAI', date:'2026-09-15', desc:'NBS 발표·중국 내수 회복 여부·부동산 카테고리 시그널' },
  { cat:'product', impact:3, title:"Apple 'Surprise and shine' 이벤트", date:'2026-09-09', desc:'존 터너스 신임 CEO 첫 무대·iPhone 18 Pro/Pro Max·폴더블 iPhone Ultra·2나노 A20 Pro·Apple Watch Series 12·AirPods 5', tickers:['AAPL'] },
  { cat:'other', impact:2, title:'미국 9월 쿼드러플 위칭', date:'2026-09-18', desc:'주식·지수 선물·주식 옵션·지수 옵션 4중 만기·분기 리밸런싱·거래량 급증' },
  { cat:'macro', impact:3, title:'미국 8월 PCE', date:'2026-09-26', desc:'BEA 8:30 ET·연준 선호 인플레 지표·9월 FOMC 이후 확인대·12월 추가 인상 경로 시그널' },
  { cat:'macro', impact:2, title:'미국 9월 미시간대 소비자심리 확정', date:'2026-09-26', desc:'마지막 주 금요일·기대 인플레 확정치·연말 소비 모멘텀 최종 확인' },
  { cat:'macro', impact:2, title:'미국 Q2 GDP 최종', date:'2026-09-25', desc:'BEA 확정치·성장 카테고리 최종 검증·9월 FOMC 이후 매크로 확인대' },
  { cat:'macro', impact:2, title:'미국 8월 기존주택판매', date:'2026-09-22', desc:'전미부동산협회(NAR) 발표·주택시장 활동 지표·금리 민감도 시그널' },
  { cat:'macro', impact:2, title:'미국 8월 신규주택판매', date:'2026-09-24', desc:'미 통계국 발표·신규 주택 수요·건설업 카테고리 시그널' },
  { cat:'macro', impact:2, title:'S&P Global 9월 PMI 플래시', date:'2026-09-23', desc:'제조업·서비스 PMI 플래시 동시 발표·9월 경기 활동 첫 확인대' },
  { cat:'ipo', impact:3, title:'앤트로픽 IPO 로드쇼 시작 예상', date:'2026-10-01', desc:'상장 밸류 2조달러·조달 최대 1,000억달러·Morgan Stanley·GS·JPM 3사 언더라이터·엔비디아 100억달러 투자 검토' },
  { cat:'macro', impact:3, title:'미국 9월 NFP 비농업 고용', date:'2026-10-02', desc:'BLS 8:30 ET·10월 첫 금요일·FOMC 첫 인상 후 첫 고용 확인대' },
  { cat:'macro', impact:2, title:'미국 8월 잠정주택판매지수', date:'2026-09-29', desc:'NAR 발표·주택시장 선행지표·금리 민감도 시그널' },
  { cat:'macro', impact:3, title:'중국 9월 NBS 제조업 PMI', date:'2026-09-30', desc:'매월 말일 발표·10월 국경절 연휴 전 중국 제조업 회복 여부 확인·글로벌 수요 시그널' },
  { cat:'macro', impact:2, title:'유로존 9월 CPI 플래시', date:'2026-09-30', desc:'유로스타트 발표·ECB 정책 방향 카타리스트·근원 CPI 동반 확인' },
  { cat:'policy', impact:2, title:'중국 국경절 연휴 시작 (증시 휴장)', date:'2026-10-01', desc:'10/1~10/8 상해·심천 휴장·홍콩 10/1만 휴장·국경절 소비 시그널 카타리스트' },
  { cat:'macro', impact:2, title:'미국 9월 ISM 서비스 PMI', date:'2026-10-05', desc:'셋째 영업일 발표·서비스업 확장 여부·인플레 재우려 확인대' },
  { cat:'macro', impact:2, title:'미국 8월 무역수지', date:'2026-10-06', desc:'BEA 발표·트럼프 관세 정책 후 무역 흐름 확인·달러 강도 카타리스트' },
  { cat:'macro', impact:3, title:'미국 9월 FOMC 의사록', date:'2026-10-07', desc:'9/16 FOMC 인상 회의 상세 톤·12월 인상 경로·닷 플롯 후속 시그널' },
  { cat:'product', impact:3, title:'누리호 5차 발사', date:'2026-10-07', desc:'나로우주센터 12:23~13:23 KST·역대 최다 15기 위성 탑재·한국 첫 위성 콘스텔레이션·백업 10/14' },
  { cat:'macro', impact:2, title:'미국 8월 소비자신용', date:'2026-10-08', desc:'Fed 발표·소비 크레딧 확장 여부·연말 소매 사이클 카타리스트' },
  { cat:'policy', impact:2, title:'한국 추석 연휴 (KRX 휴장)', date:'2026-09-24', desc:'추석 첫날·KOSPI·KOSDAQ 휴장·9/24~9/27 4일 연휴 시작·연휴 중 뉴욕 변동성 노출 카타리스트' },
  { cat:'policy', impact:2, title:'한국 추석 연휴 (KRX 휴장)', date:'2026-09-25', desc:'추석 당일·KOSPI·KOSDAQ 휴장·환율 노출 관리 대기' },
  { cat:'policy', impact:3, title:'한국 KRX 재개장 (추석 연휴 후)', date:'2026-09-28', desc:'4일 연휴 후 KOSPI·KOSDAQ 정규장 재개·9/24 마지막 종가 대비 갭 유무 확인·연휴 중 미 채권 발작·SK하이닉스 ADR 신청 반영 첫날' },
  { cat:'macro', impact:3, title:'미국 9월 ISM 제조업 PMI', date:'2026-10-01', desc:'첫 영업일 10:00 ET 발표·제조업 확장 여부·인플레 재우려 카타리스트·10년물 방향 시그널' },
  { cat:'macro', impact:2, title:'중국 9월 CPI·PPI', date:'2026-10-13', desc:'국경절 연휴 후 시프트 발표·디플레이션 국면 지속 여부·중국 부양책 확대 카타리스트' },
  { cat:'macro', impact:3, title:'미국 9월 CPI', date:'2026-10-15', desc:'BLS 8:30 ET·근원 CPI MoM·헤드라인 YoY·11월 FOMC 25bp 인하 확률 재확인 카타리스트' },
  { cat:'policy', impact:3, title:'OPEC+ 10월 회의', date:'2026-10-05', desc:'감산 유지 결정 여부·WTI 상단·에너지 섹터 방향 카타리스트' },
  { cat:'policy', impact:2, title:'한국 개천절 (KRX 휴장)', date:'2026-10-03', desc:'개천절 공휴일·KOSPI·KOSDAQ 휴장·미 NFP 반영 지연 전환' },
  { cat:'policy', impact:2, title:'한국 한글날 (KRX 휴장)', date:'2026-10-09', desc:'한글날 공휴일·KOSPI·KOSDAQ 휴장·주말 포함 3일 연휴' },
  { cat:'macro', impact:2, title:'미국 9월 PPI', date:'2026-10-14', desc:'근원 PPI MoM·헤드라인 YoY·CPI 전일 지표·공급 측 인플레 체크' },
  { cat:'policy', impact:1, title:'미국 콜럼버스 데이 (채권시장 휴장)', date:'2026-10-12', desc:'미 연방 공휴일·채권 시장 휴장·주식 시장 정상 개장·거래량 감소 가능' },
  { cat:'macro', impact:2, title:'미국 10월 미시간대 소비자심리 1차', date:'2026-10-16', desc:'10월 소비 심리 1차 추정·인플레 기대 시그널·연말 소비 사이클 체크' },
  { cat:'policy', impact:3, title:'OPEC+ 10월 생산 쿼터 회의', date:'2026-10-05', desc:'사우디 감산 유지·4분기 겨울 수요 선반영·WTI 95달러 저항 돌파 분기점' },
  { cat:'conf', impact:2, title:'OpenAI DevDay Exchange Bangalore', date:'2026-10-16', desc:'OpenAI 글로벌 투어 첫 도시·엔터프라이즈 API·에이전트 표준 확산 서사 카타리스트' },
  { cat:'conf', impact:2, title:'OpenAI DevDay Exchange Tokyo', date:'2026-10-20', desc:'OpenAI 글로벌 투어 2번째 도시·일본 엔터프라이즈 생태계·소프트뱅크 연계 서사' },
  { cat:'conf', impact:3, title:'OpenAI DevDay Exchange Seoul', date:'2026-10-22', desc:'OpenAI 글로벌 투어 3번째 도시·한국 엔터프라이즈 생태계·KT·네이버 연계 서사 분기점' },
  { cat:'conf', impact:2, title:'OpenAI DevDay Exchange Berlin', date:'2026-10-26', desc:'OpenAI 글로벌 투어 4번째 도시·유럽 엔터프라이즈 생태계·SAP·DAX 연계 서사' },
  { cat:'conf', impact:2, title:'OpenAI DevDay Exchange Paris', date:'2026-10-28', desc:'OpenAI 글로벌 투어 5번째 도시·프랑스 엔터프라이즈·Mistral AI 생태계 대치 서사' },
  { cat:'ipo', impact:3, title:'Anthropic IPO 투자자 미팅', date:'2026-10-14', desc:'Anthropic 공모 투자자 미팅 D-day·밸류 9,650억달러·Morgan Stanley·GS·JPM 공동 주관·11월 Nasdaq 상장 로드쇼 가동 분기점' },
  { cat:'macro', impact:3, title:'중국 Q3 GDP·9월 산업생산·소매판매', date:'2026-10-19', desc:'NBS 분기 성장률 + 월간 활동지표 동시 발표·4분기 부양 공식화·조강 CAPEX 가늠' },
  { cat:'macro', impact:3, title:'10월 FOMC 결과', date:'2026-10-29', desc:'KST 오전 3시·기준금리 결정 (10월은 점도표·SEP 없음)·연말 금리 경로 분수령' },
  { cat:'product', impact:3, title:'Google Gemini 3.0 Ultra 공개 예상', date:'2026-10-30', desc:'10월 말 글로벌 롤아웃 공식화·멀티모달 추론·에이전트·코딩 리더십 재점화·TPU v6 Trillium 수직 통합·Workspace·Vertex AI 통합 분수령' },
  { cat:'conf', impact:2, title:'OpenAI DevDay Exchange London', date:'2026-11-03', desc:'OpenAI 글로벌 투어 6번째 도시·영국 엔터프라이즈 생태계·DeepMind 대치 서사' },
  { cat:'policy', impact:3, title:'OPEC+ 11월 생산 쿼터 회의', date:'2026-11-01', desc:'7개국 가상 회의·11월 쿼터 하루 3,101만 배럴 동결 2연속 유지 테스트·WTI 100달러 저항 돌파 분기점' },
  { cat:'ipo', impact:3, title:'Anthropic IPO 로드쇼 공식 가동 예상', date:'2026-11-09', desc:'Bloomberg 보도 기반·11/9 주 투자자 미팅·밸류 1.8~2조달러·Goldman·JPMorgan·모건스탠리 공동 주관·11/26 전 Nasdaq 상장 레이스' },
  { cat:'policy', impact:3, title:'OPEC+ 장관회의 (2027 쿼터)', date:'2026-11-29', desc:'OPEC+ 장관급 회의·2027 생산 쿼터 프레임워크 결정·2022 쿠션 복원 여부·공급 과잉 공방 분수령' },
  { cat:'macro', impact:3, title:'미국 10월 NFP 비농업 고용', date:'2026-11-06', desc:'BLS 8:30 ET·11월 첫 금요일·10/29 FOMC 후 첫 고용 지표·12월 FOMC 경로 분기점' },
  { cat:'macro', impact:2, title:'중국 10월 수출입·무역수지', date:'2026-11-07', desc:'해관총서 발표·국경절 소비·4분기 수출 모멘텀 체크·美中 무역 재협상 환경' },
  { cat:'conf', impact:2, title:'Anthropic IPO 사후 거래 1주', date:'2026-11-23', desc:'IPO 거래 개시 뒤 1주 밸류 디스커버리 소화·비상장 AI 피어 밸류 리레이팅 cadence·OpenAI·xAI 레퍼런스 활용 윈도우' },
  { cat:'macro', impact:3, title:'미국 9월 PCE 물가', date:'2026-10-30', desc:'BEA 8:30 ET·Fed 선호 인플레 지표·FOMC 10/29 익일 발표·12월 FOMC 25bp 추가 인하 경로 분수령' },
  { cat:'macro', impact:2, title:'중국 10월 산업생산·소매판매·고정자산투자', date:'2026-11-14', desc:'NBS 발표·Q4 중국 매크로 가속 확인대·조강 CAPEX·소비 모멘텀·AI 그리드 수요 분수령' },
  { cat:'macro', impact:2, title:'중국 10월 제조업·비제조업 PMI', date:'2026-10-31', desc:'NBS 발표·10월 Q4 모멘텀 선행·조강 CAPEX·AI 데이터센터 전력 수요 반영' },
  { cat:'macro', impact:2, title:'중국 10월 Caixin 제조업 PMI', date:'2026-11-02', desc:'민간 중소기업 체감지수·수출 수주·고용 지표·NBS PMI 대조 확인' },
  { cat:'macro', impact:2, title:'영국 BOE 11월 통화정책위원회', date:'2026-11-05', desc:'Bank Rate 결정·QT 가이던스·파운드 환율·유로존 금리 경로 분기점' },
  { cat:'macro', impact:2, title:'중국 10월 CPI·PPI', date:'2026-11-09', desc:'NBS 발표·디플레이션 지속 여부·PBOC Q4 완화 경로 분수령' },
  { cat:'macro', impact:2, title:'미국 10월 자동차 판매(SAAR)', date:'2026-11-03', desc:'자동차 메이커 월별 공시·현대차·기아 미국 판매·관세·EV 수요 가이던스 분수령' },
  { cat:'macro', impact:1, title:'미국 10월 ISM 서비스업 PMI', date:'2026-11-04', desc:'서비스업 체감·고용·가격 지표·11/6 NFP 선행' },
  { cat:'macro', impact:3, title:'미국 10월 CPI', date:'2026-11-13', desc:'BLS 8:30 ET·12월 FOMC 25bp 인하 경로 분수령·근원 CPI MoM 컨센 +0.3%' },
  { cat:'macro', impact:3, title:'한국은행 11월 금통위', date:'2026-11-06', desc:'이창용 총재 기준금리 결정·한미 금리차·원달러 1,380원대 환율 분수령' },
  { cat:'macro', impact:2, title:'미국 11월 미시간대 소비자심리 1차', date:'2026-11-13', desc:'소비자 기대 인플레이션·심리 지표·연말 소비 모멘텀 선행' },
  { cat:'macro', impact:3, title:'10월 FOMC 의사록', date:'2026-11-18', desc:'10/29 FOMC 25bp 인하 결정 배경·위원 분화·12월 추가 인하 경로 분수령' },
  { cat:'conf', impact:2, title:'OpenAI DevDay 멕시코시티', date:'2026-11-10', desc:'DevDay 지역 이벤트·GPT-6 Sol·Luna 생태계·AgentKit·앱 스토어 리부트' },
  { cat:'macro', impact:1, title:'미국 11월 재향군인의 날', date:'2026-11-11', desc:'채권시장 휴장·주식시장 개장·거래량 감소·연초 반등 모멘텀 체크' },
  { cat:'ipo', impact:3, title:'Anthropic IPO 거래 개시', date:'2026-11-19', desc:'Nasdaq ANT 거래 개시·공모가 $70~78·825백만주·NVDA·GOOGL 각 100억달러 사모 참여·밸류 1조1,000억~1조4,000억달러' },
  { cat:'macro', impact:1, title:'미국 11월 NAHB 주택시장지수', date:'2026-11-17', desc:'건설업체 심리·주택 수요·연말 모멘텀 체크·금리 민감도' },
  { cat:'macro', impact:2, title:'중국 10월 CPI·PPI', date:'2026-11-12', desc:'NBS 발표·디플레 압력 재점검·Q4 경기부양·AI 그리드 수요 모멘텀 선행' },
  { cat:'macro', impact:2, title:'미국 11월 S&P 글로벌 PMI 플래시', date:'2026-11-20', desc:'제조·서비스 PMI 플래시·Q4 성장 모멘텀 체크·12월 FOMC 가이던스 분수령' },
  { cat:'ipo', impact:3, title:'Anthropic IPO 프라이싱', date:'2026-11-18', desc:'공모가 $70~78·825백만주·공모 규모 최대 644억달러·NVDA·GOOGL·AMD·AVGO·MU·MSFT·TSMC 각 사모 참여·11/19 거래 개시' },
  { cat:'earnings', impact:3, title:'NVIDIA Q3 FY27 실적', date:'2026-11-17', desc:'Rubin 양산 cadence·HBM4 LTA 가이던스 공식화·2027 CAPEX 1조달러대 번레이트·젠슨 황 CEO 조사 소화 분수령' },
  { cat:'policy', impact:2, title:'Jensen Huang 하원 비공개 브리핑', date:'2026-11-18', desc:'하원 공화당 3명 상임위원장 요청·CEO 외부 조사 소화·중국 관련 포지션 공방 분수령' },
  { cat:'policy', impact:1, title:'미국 추수감사절 (휴장)', date:'2026-11-26', desc:'NYSE·Nasdaq 휴장·채권시장 휴장·연말 소비 시즌 공식 개막' },
  { cat:'policy', impact:1, title:'미국 블랙프라이데이 (단축)', date:'2026-11-27', desc:'NYSE·Nasdaq 조기 폐장(13:00 ET)·연말 소비 데이터 분수령·리테일주 바스켓 반응 체크' },
  { cat:'other', impact:2, title:'사이버먼데이 리테일 데이터', date:'2026-11-30', desc:'온라인 소비 지표·AMZN·리테일 ETF 바스켓 분수령·Q4 가이던스 선행' },
  { cat:'macro', impact:3, title:'미국 10월 PCE 물가지수', date:'2026-11-25', desc:'연준 선호 인플레 지표·근원 PCE YoY·12월 FOMC 25bp 인하 공식화 분수령' },
  { cat:'macro', impact:2, title:'미국 Q3 GDP 2차 추정', date:'2026-11-24', desc:'BEA 2차 추정·소비·투자 세부 재검증·Q4 모멘텀 선행 지표' },
  { cat:'macro', impact:3, title:'한국 11월 금통위', date:'2026-11-26', desc:'기준금리 결정·25bp 인하 공식화 윈도우·원달러 환율·외국인 플로 분수령' },
  { cat:'macro', impact:2, title:'한국 Q3 GDP 속보치', date:'2026-11-27', desc:'한국은행 잠정 성장률·내수·수출 모멘텀 분수령·금통위 후속 데이터 포인트' },
  { cat:'policy', impact:3, title:'OPEC+ 11월 정례 회의', date:'2026-11-29', desc:'사우디·러시아 쿼터 결정·2027 생산 프레임워크 공식화 윈도우·WTI·브렌트 재검증 분수령' },
  { cat:'policy', impact:3, title:'Jensen Huang 하원 비공개 브리핑', date:'2026-12-01', desc:'하원 요청·젠슨 황 CEO 중국 노출 조사·국가안보 공방·NVIDIA 중국 매출 가이던스 분수령' },
  { cat:'policy', impact:2, title:'Tim Teter 하원 비공개 브리핑', date:'2026-12-02', desc:'NVIDIA General Counsel·국가안보 공방·중국 라이센스 포지션 재검증' },
  { cat:'macro', impact:2, title:'중국 11월 CPI·PPI', date:'2026-12-10', desc:'NBS 발표·디플레 압력 재점검·Q4 경기부양 효과 체크·AI 그리드 수요 모멘텀 선행' },
  { cat:'macro', impact:3, title:'미국 11월 CPI', date:'2026-12-10', desc:'BLS 8:30 ET·근원 CPI MoM 컨센·12월 FOMC 결정 직전 핵심 지표·25bp 인하 공식화 분수령' },
  { cat:'macro', impact:2, title:'미국 11월 PPI', date:'2026-12-11', desc:'근원 PPI 동반 발표·PCE 선행·공급체인 인플레 재점검' },
  { cat:'macro', impact:3, title:'12월 FOMC 결과·점도표·SEP', date:'2026-12-10', desc:'KST 오전 4시·기준금리 결정·2027 점도표·SEP 분기 경제전망·25bp 인하 공식화 분수령' },
  { cat:'macro', impact:3, title:'미국 11월 NFP 비농업 고용', date:'2026-12-04', desc:'BLS 8:30 ET·12월 첫째 금요일·12월 FOMC 결정 직전 노동시장 최종 확인대' },
  { cat:'macro', impact:2, title:'FOMC 1일차 정책회의 시작', date:'2026-12-09', desc:'12월 9~10일 2일 정책회의 개시·점도표·SEP·25bp 인하 선반영 공방 분수령' },
  { cat:'macro', impact:2, title:'중국 11월 수출입', date:'2026-12-07', desc:'해관총서 발표·Q4 수출 모멘텀·대중 반도체 수출 규제 영향 재점검' },
  { cat:'macro', impact:2, title:'미국 11월 ISM 서비스업 PMI', date:'2026-12-03', desc:'ISM 발표·서비스 경기 모멘텀·12월 FOMC 결정 선행 지표' },
  { cat:'macro', impact:2, title:'미국 10월 도매재고·소비자신용', date:'2026-12-08', desc:'도매재고 월간 변동·소비자 신용 증감·연말 소비 수요 선행' },
  { cat:'macro', impact:2, title:'미국 12월 미시간 소비자심리 예비치', date:'2026-12-12', desc:'미시간대 조사·소비자 기대 인플레이션·FOMC 결정 직후 심리 재확인' },
  { cat:'macro', impact:2, title:'미국 12월 엠파이어 제조업 지수', date:'2026-12-15', desc:'뉴욕 연준 발표·12월 제조업 모멘텀·Q4 산업생산 선행' },
  { cat:'macro', impact:2, title:'미국 11월 소매판매·산업생산', date:'2026-12-17', desc:'연말 쇼핑 시즌 소비 데이터·산업생산 동반 발표·FOMC 결정 직후 체크' },
  { cat:'macro', impact:2, title:'미국 12월 필라델피아 연준 제조업', date:'2026-12-18', desc:'필라델피아 연준 조사·12월 제조업 모멘텀·엠파이어 지수와 교차 검증' },
  { cat:'macro', impact:2, title:'중국 11월 산업생산·소매판매·고정자산투자', date:'2026-12-16', desc:'NBS 월간 매크로 3종·Q4 경기부양 효과·대외 수요 재점검' },
  { cat:'macro', impact:3, title:'연준 추가 인상 후폭풍·2027 경로 공방', date:'2026-12-16', desc:'12/9~10 FOMC 25bp 추가 인상 4.00~4.25% 상단·12-0 만장일치·dot plot 2027 추가 2회 인상 전망·AI CAPEX 둔화 공방 후폭풍' },
  { cat:'policy', impact:3, title:'NVIDIA 10-Q Q3 FY27 재제출 윈도우', date:'2026-12-18', desc:'12/4 10-Q 제출 지연·material weakness 자인·이사회 수출통제 조사 결론 윈도우·수출통제 공방 분수령' },
  { cat:'macro', impact:2, title:'BOJ 12월 금융정책결정회의', date:'2026-12-18', desc:'KST 오후·단기금리 0.75% 수준 유지 공방·장기국채 매입 테이퍼링·엔화 흐름 분수령' },
  { cat:'macro', impact:2, title:'미국 선물·옵션 쿼드러플 위칭', date:'2026-12-18', desc:'주식 옵션·지수 옵션·지수 선물·개별주 선물 동시 만기·연말 변동성 피크' },
  { cat:'macro', impact:3, title:'미국 11월 PCE 물가·개인소득·소비지출', date:'2026-12-19', desc:'연준 선호 인플레이션 지표·core PCE 전월대비 모멘텀·FOMC 결과 소화 뒤 분기점' },
  { cat:'macro', impact:2, title:'미국 12월 컨퍼런스보드 소비자심리', date:'2026-12-22', desc:'12월 소비자심리·기대 지수·고용 전망·연말 소비 모멘텀 체크' },
  { cat:'macro', impact:2, title:'미국 Q3 GDP 최종치·11월 내구재 주문', date:'2026-12-23', desc:'Q3 경제성장률 최종·11월 내구재 수주·자본재 수주·CAPEX 대리 지표' },
  { cat:'policy', impact:2, title:'미국 증시 조기 폐장 (크리스마스 이브)', date:'2026-12-24', desc:'NYSE·나스닥 13시(현지) 조기 폐장·연말 거래 유동성 공백' },
  { cat:'policy', impact:3, title:'미국·한국 증시 휴장 (크리스마스)', date:'2026-12-25', desc:'NYSE·나스닥·KRX 전면 휴장·크리스마스 공휴일' },
  { cat:'policy', impact:3, title:'한국 증시 배당락일 (12월 결산)', date:'2026-12-29', desc:'KRX 배당기준일 익일·주가 배당락 반영·주요 결산법인 배당수익률 반영 시작' },
  { cat:'macro', impact:1, title:'미국 10월 S&P/Case-Shiller 주택가격 지수', date:'2026-12-29', desc:'20대 대도시 주택가격 YoY·주거 비용 CPI 선행' },
  { cat:'macro', impact:2, title:'미국 11월 잠정주택판매·시카고 PMI', date:'2026-12-30', desc:'잠정주택판매 pending home sales·시카고 지역 PMI·연말 경제 활동' },
  { cat:'policy', impact:3, title:'한국 증시 폐장 (연말)', date:'2026-12-31', desc:'KRX 연말 폐장일·2026 거래 마감·주식 양도세 기준일·배당 지급 명부 확정' },
  { cat:'macro', impact:2, title:'중국 12월 공식 제조업·비제조업 PMI', date:'2026-12-31', desc:'국가통계국 공식 PMI·중국 Q4 경기·춘절 전 활동 지표' },
  { cat:'policy', impact:3, title:'美 반도체 수출통제 법안 서명 데드라인', date:'2027-01-01', desc:'트럼프 12/21 법안 수령·서명·거부권 데드라인·중국향 HBM·장비 추가 제약 리스크·중국 희토류 보복 분수령' },
  { cat:'policy', impact:3, title:'미국·한국 증시 휴장 (신정)', date:'2027-01-01', desc:'NYSE·나스닥·KRX 전면 휴장·2027 새해 첫 날' },
  { cat:'other', impact:2, title:'Santa 랠리 창구 종료 (NYSE 거래일 5)', date:'2027-01-05', desc:'12/24~1/5 Santa 랠리 창구 마감·2026년 창구 수익률 집계·2027 1월 효과(January Effect) 전환 분수령' },
  { cat:'conf', impact:3, title:'CES 2027 개막 (라스베이거스)', date:'2027-01-06', desc:'Samsung·LG·Hyundai·NVIDIA 키노트·AI Home·SDV·로봇 공개 윈도우·2027 가전·모빌리티 로드맵 분수령' },
  { cat:'conf', impact:2, title:'CES 2027 마감', date:'2027-01-09', desc:'CES 2027 폐막·AI·반도체·자동차 신제품 roundup' },
  { cat:'macro', impact:2, title:'미국 12월 ISM 제조업 PMI', date:'2027-01-04', desc:'ISM 제조업 PMI·2027 새해 첫 매크로 지표·공장 경기·CAPEX 선행' },
  { cat:'macro', impact:3, title:'미국 12월 NFP 비농업 고용', date:'2027-01-08', desc:'12월 고용 시그널·첫 FOMC(1월) 직전 매크로·시간당 임금·실업률 공방' },
  { cat:'conf', impact:3, title:'JPMorgan 헬스케어 컨퍼런스 2027 개막', date:'2027-01-11', desc:'45주년·전통적 바이오·헬스케어 IR·L/O 협약 분수령·삼성바이오·셀트리온 포함 K-바이오·GLP-1·CDMO·AI 신약 cadence 재조명' },
  { cat:'conf', impact:2, title:'JPMorgan 헬스케어 컨퍼런스 2027 마감', date:'2027-01-14', desc:'4일간 IR 라운드 종료·L/O 발표 marathon·CDMO·AI 바이오 유니콘(Xaira·Isomorphic) 재평가 분기점' },
  { cat:'macro', impact:3, title:'미국 12월 CPI 소비자물가지수', date:'2027-01-13', desc:'12월 CPI·헤드라인·core·1월 FOMC 직전 매크로·실질금리 공방·채권·달러·메타 민감도 최대 지표' },
  { cat:'macro', impact:2, title:'미국 12월 PPI 생산자물가지수', date:'2027-01-14', desc:'12월 PPI·헤드라인·core·CPI 다음날 발표·PCE 선행 시그널·FOMC 매파 수위 재검증' },
  { cat:'product', impact:3, title:'NVIDIA Jensen Huang CES 2027 키노트', date:'2027-01-05', desc:'Jensen Huang CES 2027 키노트·Vera Rubin 풀양산·Blackwell Ultra·2027 AI DC 로드맵 공개·AMD Lisa Su 키노트 동일 윈도우' },
  { cat:'macro', impact:2, title:'미국 주간 신규 실업수당 청구', date:'2027-01-07', desc:'주간 신규 실업수당 청구·NFP 선행 시그널·1월 FOMC 매파 수위 재검증·노동시장 균형' },
  { cat:'earnings', impact:3, title:'삼성전자·SK하이닉스 Q4 잠정실적 윈도우', date:'2027-01-12', desc:'4Q 2026 잠정실적 발표 윈도우·HBM4 양산 가이던스·2027 CAPEX·메모리 가격 반등 cadence 분수령' },
];

// 외부에서 접근할 변수명 (다른 update.js와 일관성)















































// === AUTO-EARNINGS (scripts/fetch-earnings-calendar.js 자동 생성 — 손대지 말 것) ===
const autoEarnings = [
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Delta Air Lines 실적",
    "date": "2027-01-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "DAL"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "BlackRock 실적",
    "date": "2027-01-14",
    "desc": "실적 발표 예정",
    "tickers": [
      "BLK"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "JPMorgan 실적",
    "date": "2027-01-14",
    "desc": "실적 발표 예정",
    "tickers": [
      "JPM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Morgan Stanley 실적",
    "date": "2027-01-14",
    "desc": "실적 발표 예정",
    "tickers": [
      "MS"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "TSMC 실적",
    "date": "2027-01-14",
    "desc": "실적 발표 예정",
    "tickers": [
      "TSM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Wells Fargo 실적",
    "date": "2027-01-14",
    "desc": "실적 발표 예정",
    "tickers": [
      "WFC"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Bank of America 실적",
    "date": "2027-01-15",
    "desc": "실적 발표 예정",
    "tickers": [
      "BAC"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Goldman Sachs 실적",
    "date": "2027-01-19",
    "desc": "실적 발표 예정",
    "tickers": [
      "GS"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성바이오로직스 실적",
    "date": "2027-01-20",
    "desc": "실적 발표 예정",
    "tickers": [
      "207940"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Charles Schwab 실적",
    "date": "2027-01-21",
    "desc": "실적 발표 예정",
    "tickers": [
      "SCHW"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Intuitive Surgical 실적",
    "date": "2027-01-21",
    "desc": "실적 발표 예정",
    "tickers": [
      "ISRG"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성전기 실적",
    "date": "2027-01-21",
    "desc": "실적 발표 예정",
    "tickers": [
      "009150"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Schlumberger 실적",
    "date": "2027-01-22",
    "desc": "실적 발표 예정",
    "tickers": [
      "SLB"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG이노텍 실적",
    "date": "2027-01-25",
    "desc": "실적 발표 예정",
    "tickers": [
      "011070"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Boeing 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "BA"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Johnson Controls 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "JCI"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Lockheed Martin 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "LMT"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Northrop Grumman 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "NOC"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Roper Tech 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "ROP"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "RTX Corp 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "RTX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Visa 실적",
    "date": "2027-01-26",
    "desc": "실적 발표 예정",
    "tickers": [
      "V"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "ASML 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "ASML"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "GE Vernova 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "GEV"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "General Dynamics 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "GD"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "General Motors 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "GM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Kinder Morgan 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "KMI"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Lam Research 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "LRCX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG디스플레이 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "034220"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LS일렉트릭 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "010120"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Meta 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "META"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Microsoft 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "MSFT"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "NextEra 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "NEE"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "ServiceNow 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "NOW"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "SK아이이테크놀로지 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "361610"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "SK하이닉스 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "000660"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Starbucks 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "SBUX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Teradyne 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "TER"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Tesla 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "TSLA"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "기아 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "000270"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성물산 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "028260"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성전자 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "005930"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대모비스 실적",
    "date": "2027-01-27",
    "desc": "실적 발표 예정",
    "tickers": [
      "012330"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "HD현대중공업 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "329180"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "L3Harris 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "LHX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG생활건강 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "051900"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG에너지솔루션 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "373220"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Mastercard 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "MA"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Mobileye 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "MBLY"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "OCI홀딩스 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "010060"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Parker Hannifin 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "PH"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "POSCO홀딩스 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "005490"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Trane Tech 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "TT"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "대우건설 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "047040"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성SDS 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "018260"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대로템 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "064350"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대자동차 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "005380"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대제철 실적",
    "date": "2027-01-28",
    "desc": "실적 발표 예정",
    "tickers": [
      "004020"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Air Products 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "APD"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "American Express 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "AXP"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Chevron 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "CVX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "ExxonMobil 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "XOM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG전자 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "066570"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Regeneron 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "REGN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "하나금융 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "086790"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대위아 실적",
    "date": "2027-01-29",
    "desc": "실적 발표 예정",
    "tickers": [
      "011210"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Palantir 실적",
    "date": "2027-02-01",
    "desc": "실적 발표 예정",
    "tickers": [
      "PLTR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "AMD 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "AMD"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "AMETEK 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "AME"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Chipotle 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "CMG"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Eaton 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "ETN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Emerson Elec 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "EMR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Enphase 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "ENPH"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Hubbell 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "HUBB"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Merck 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "MRK"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "PayPal 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "PYPL"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Pentair 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "PNR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "TransDigm 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "TDG"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "삼성SDI 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "006400"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한온시스템 실적",
    "date": "2027-02-02",
    "desc": "실적 발표 예정",
    "tickers": [
      "018880"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "AbbVie 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "ABBV"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Alphabet 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "GOOGL"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Eli Lilly 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "LLY"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Lennox Intl 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "LII"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Modine 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "MOD"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Novo Nordisk 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "NVO"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Uber 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "UBER"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한화오션 실적",
    "date": "2027-02-03",
    "desc": "실적 발표 예정",
    "tickers": [
      "042660"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Amazon 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "AMZN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Bloom Energy 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "BE"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Carrier 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "CARR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "CJ ENM 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "035760"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "ConocoPhillips 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "COP"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "DL이앤씨 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "000210"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Fortinet 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "FTNT"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "GS리테일 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "007070"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "HDC현대산업개발 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "294870"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Huntington Ingalls 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "HII"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "KB금융 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "105560"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "KT&G 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "033780"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG유플러스 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "032640"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "LG화학 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "051910"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Linde 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "LIN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Rockwell Auto 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "ROK"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "SK바이오팜 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "326030"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "SK텔레콤 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "017670"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Strategy 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "MSTR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Toyota 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "TM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "넷마블 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "251270"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "셀트리온 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "068270"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "신한지주 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "055550"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "에코프로비엠 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "247540"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "포스코퓨처엠 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "003670"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한국타이어 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "161390"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한미약품 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "128940"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한화솔루션 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "009830"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "현대건설 실적",
    "date": "2027-02-04",
    "desc": "실적 발표 예정",
    "tickers": [
      "000720"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "HD현대일렉트릭 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "267260"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "NAVER 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "035420"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "롯데쇼핑 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "023530"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "아모레퍼시픽 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "090430"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "우리금융 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "316140"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한미반도체 실적",
    "date": "2027-02-05",
    "desc": "실적 발표 예정",
    "tickers": [
      "042700"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Arista 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "ANET"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Cloudflare 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "NET"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Ecolab 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "ECL"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "SpaceX 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "SPCX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Xylem 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "XYL"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Zebra Tech 실적",
    "date": "2027-02-09",
    "desc": "실적 발표 예정",
    "tickers": [
      "ZBRA"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Albemarle 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "ALB"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Centrus 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "LEU"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Cisco 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "CSCO"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Cognex 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "CGNX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Equinix 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "EQIX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Fiserv 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "FI"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Ford 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "F"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Generac 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "GNRC"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "KT 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "030200"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Vertiv 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "VRT"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Watts Water 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "WTS"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "에스엠 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "041510"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "카카오게임즈 실적",
    "date": "2027-02-10",
    "desc": "실적 발표 예정",
    "tickers": [
      "293490"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Coinbase 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "COIN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Digital Realty 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "DLR"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "HD한국조선해양 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "009540"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Iridium 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "IRDM"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Rivian 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "RIVN"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Vertex Pharma 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "VRTX"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "카카오 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "035720"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한화 실적",
    "date": "2027-02-11",
    "desc": "실적 발표 예정",
    "tickers": [
      "000880"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "Cameco 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "CCJ"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "CJ제일제당 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "097950"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "엔씨소프트 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "036570"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "위메이드 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "112040"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "카카오페이 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "377300"
    ],
    "src": "auto-earnings"
  },
  {
    "cat": "earnings",
    "impact": 2,
    "title": "한화에어로스페이스 실적",
    "date": "2027-02-12",
    "desc": "실적 발표 예정",
    "tickers": [
      "012450"
    ],
    "src": "auto-earnings"
  }
];
const calendarEvents = { recurring, fixed: fixed.concat(typeof autoEarnings !== "undefined" ? autoEarnings : []) };
