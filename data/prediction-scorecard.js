// 예측 스코어카드 — 하루 3종목 방향 예측 + 당일 prices-snapshot 자동 채점
// 최신순, 최대 7건. 에이전트가 매일 prepend + 채점 + 트리밍.
//
// direction: "up" | "down"
// result:    null(채점 전) | "hit" | "miss"
//   hit  — 예측 방향 일치 (|actual| ≥ 0.5%) OR 소폭 움직임 (|actual| < 0.5%)
//   miss — 예측 방향 반대 (|actual| ≥ 0.5%)
const PREDICTION_SCORECARD = [
  {
    "date": "2026-12-01",
    "made": "2026-12-01 07:25 KST",
    "predictions": [
      {
        "label": "삼성전기",
        "ticker": "009150",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 915,000원 +11.4% - MLCC·애플 공급망 리더십 지속, 외국인 반도체 바스켓 집중 매수 cadence, HBM4 PCB 수주 레버리지가 upside 축.",
        "result": "hit",
        "actual": 2.8
      },
      {
        "label": "두산에너빌리티",
        "ticker": "034020",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 46,800원 +6.6% - AI DC 전력 수요 cadence, SMR 설계 승인 모멘텀, 美 전력 CAPEX 가이던스 상향이 upside 축.",
        "result": "hit",
        "actual": 3.6
      },
      {
        "label": "NVDA",
        "ticker": "NVDA",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 151.09달러 +0.4% - 12/10 분기 실적 D-9, Vera Rubin 선적 cadence, HBM4 공급체인 다변화, AI 가속기 바스켓 매수 복귀가 upside 축.",
        "result": "hit",
        "actual": 0.6
      }
    ]
  },
  {
    "date": "2026-11-30",
    "made": "2026-11-27 07:10 KST",
    "predictions": [
      {
        "label": "하이브",
        "ticker": "352820",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 185,700원 +5.0% 급등 - 한중 훈풍·한한령 완화 기대에 엔터 바스켓 외국인 순매수 복귀, 2027 글로벌 투어 가이던스 레버리지가 upside 축.",
        "result": "hit",
        "actual": -0.4
      },
      {
        "label": "한화시스템",
        "ticker": "272210",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 49,050원 +3.8% 강세 - 방산·우주 수주 모멘텀 재점화, 쎄트렉아이·켄코아 동반 급등 테마 전파가 upside 축.",
        "result": "hit",
        "actual": 1.4
      },
      {
        "label": "LMT",
        "ticker": "LMT",
        "market": "US",
        "direction": "up",
        "rationale": "직전 종가 599.24달러 +2.1% 강세 - 방산 바스켓 재매수 지속, F-35 Lot 20·FY27 가이던스 중기 레버리지가 upside 축.",
        "result": "hit",
        "actual": 1.1
      }
    ]
  },
  {
    "date": "2026-11-26",
    "made": "2026-11-26 07:35 KST",
    "predictions": [
      {
        "label": "삼성바이오로직스",
        "ticker": "207940",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 1,363,000원 +5.7% 방어 매수 - 반도체 투매 내 CDMO 리더십 복원·금통위 D-day 25bp 인하 공식화 윈도우·바이오 바스켓 로테이션 지속이 upside 축.",
        "result": "miss",
        "actual": -1
      },
      {
        "label": "코스맥스",
        "ticker": "192820",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 327,000원 +12.2% 급등 뒤 방어 로테이션 모멘텀 지속 - 중국 신규 수주·K뷰티 글로벌 수출·연말 소비 시즌 cadence가 upside 축.",
        "result": "hit",
        "actual": 1.8
      },
      {
        "label": "META",
        "ticker": "META",
        "market": "US",
        "direction": "up",
        "rationale": "직전 종가 595.47달러 +1.0% 상대 강세 - AI 바스켓 중 메가캡 방어 리더십·추수감사절 전 리스크오프 자금 선호·광고 매출 가이던스 안정이 upside 축.",
        "result": "hit",
        "actual": 3.4
      }
    ]
  },
  {
    "date": "2026-11-25",
    "made": "2026-11-25 07:15 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "down",
        "rationale": "직전 거래일 189,400원 +6.7% 폭등 마감 뒤 미국 반도체 야간 급락 여진 - NVDA -7.3%·MU -10.5%·AMD -9.9% 조정 전파·외국인 반도체 바스켓 차익실현 매물 유입 가능성이 downside 축.",
        "result": "hit",
        "actual": -9.1
      },
      {
        "label": "현대자동차",
        "ticker": "005380",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 275,000원 +11.1% 폭등 마감 뒤 자동차 바스켓 외국인 순매수 복귀 모멘텀 지속 - 반도체 조정 내 비반도체 섹터 로테이션·금통위 D-1 유동성 기대·북미 하이브리드 판매가 upside 축.",
        "result": "miss",
        "actual": -1.8
      },
      {
        "label": "LLY",
        "ticker": "LLY",
        "market": "US",
        "direction": "up",
        "rationale": "직전 종가 1,411.97달러 +3.5% 상승 - 반도체 조정 내 방어주 로테이션 복원·릴리·오젬픽 매출 가이던스·11/25 PCE 발표 소프트 시 안전자산 선호가 upside 축.",
        "result": "hit",
        "actual": 3.2
      }
    ]
  },
  {
    "date": "2026-11-24",
    "made": "2026-11-24 07:35 KST",
    "predictions": [
      {
        "label": "삼성SDS",
        "ticker": "018260",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 177,200원 -15.4% 폭락 뒤 기술적 반등 기대 - 클라우드 매출 YoY 18% 성장·엔터프라이즈 ARR cadence·forward P/E 14 저점 매수 유입이 upside 축.",
        "result": "hit",
        "actual": 4.9
      },
      {
        "label": "SK하이닉스",
        "ticker": "000660",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 1,085,000원 -2.5% 종가 - 미국 AI 랠리 동조·HBM4 공급 cadence·외국인 반도체 바스켓 매도 축소·금통위 D-2 유동성 기대가 upside 축.",
        "result": "hit",
        "actual": 8.9
      },
      {
        "label": "DELL",
        "ticker": "DELL",
        "market": "US",
        "direction": "up",
        "rationale": "직전 종가 335.70달러 +20.7% 폭등 뒤 AI 서버 바스켓 랠리 모멘텀 지속 - AI 서버 수주 백로그·엔비디아 급반등 연동·하이퍼스케일러 CAPEX cadence가 upside 축.",
        "result": "hit",
        "actual": 20.5
      }
    ]
  },
  {
    "date": "2026-11-23",
    "made": "2026-11-21 07:35 KST",
    "predictions": [
      {
        "label": "크래프톤",
        "ticker": "259960",
        "market": "KR",
        "direction": "up",
        "rationale": "금요일 종가 202,500원 +2.7% 상대 강세 - 반도체 투매 속 게임·엔터 방어주 로테이션·PUBG 모바일 중국 매출 가속·2027 상반기 신작 파이프라인 가이던스가 upside 축.",
        "result": "miss",
        "actual": -4.9
      },
      {
        "label": "GOOGL",
        "ticker": "GOOGL",
        "market": "US",
        "direction": "up",
        "rationale": "금요일 종가 277.97달러 +1.9% 상대 강세 - 반도체 투매 속 AI 광고·클라우드 매출 가이던스 재부각·Gemini 3 Pro 엔터프라이즈 ARR cadence·앤트로픽 상장 레퍼런스 생태계 수혜가 upside 축.",
        "result": "miss",
        "actual": -2.7
      },
      {
        "label": "AMD",
        "ticker": "AMD",
        "market": "US",
        "direction": "down",
        "rationale": "금요일 종가 444.91달러 -9.1% 급락 - AI 칩 바스켓 매물 심화·NVDA 루빈 cadence 선반영 피로·커스텀 ASIC 바스켓 분화 공방·MI350X OpenAI 공급 재검증이 downside 축.",
        "result": "hit",
        "actual": -13.2
      }
    ]
  },
  {
    "date": "2026-11-20",
    "made": "2026-11-20 07:40 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 196,900원 +1.1% 반등 - 반도체 바스켓 리더십 복원·외국인 재진입·HBM4 양산 cadence 지지·11/26 금통위 D-6 금리 인하 기대 가치주 로테이션 수혜가 upside 축.",
        "result": "miss",
        "actual": -5.9
      },
      {
        "label": "CRWD",
        "ticker": "CRWD",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 251.22달러 +6% 랠리 - 사이버보안 바스켓 로테이션 리더십 재확인·Q2 FY27 어닝 분기점 임박·OKTA +8.3%·PANW +4.7% 동반 강세가 upside 축.",
        "result": "hit",
        "actual": 2.7
      },
      {
        "label": "NVDA",
        "ticker": "NVDA",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 153.44달러 +1.6% 반등 - Q3 FY27 호실적 모멘텀 소화·Q4 가이던스 1,300억달러 서프라이즈·Kress CEO 체제 안착·Rubin 2027 상반기 양산 cadence가 upside 축.",
        "result": "miss",
        "actual": -3.3
      }
    ]
  }
];
채점 완료: 2026-12-01 기준 변경된 항목 있음
