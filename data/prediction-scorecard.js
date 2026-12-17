// 예측 스코어카드 — 하루 3종목 방향 예측 + 당일 prices-snapshot 자동 채점
// 최신순, 최대 7건. 에이전트가 매일 prepend + 채점 + 트리밍.
//
// direction: "up" | "down"
// result:    null(채점 전) | "hit" | "miss"
//   hit  — 예측 방향 일치 (|actual| ≥ 0.5%) OR 소폭 움직임 (|actual| < 0.5%)
//   miss — 예측 방향 반대 (|actual| ≥ 0.5%)
const PREDICTION_SCORECARD = [
  {
    "date": "2026-12-17",
    "made": "2026-12-17 07:20 KST",
    "predictions": [
      {
        "label": "현대일렉트릭",
        "ticker": "267260",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 529,000원 +4.3% - 전력·그리드 상단 레짐·변압기 공급 병목·북미 그리드 CAPEX·AI 데이터센터 전력 후방 수요·美 전력 바스켓(GEV·VRT·DELL) 랠리 동조가 upside 축.",
        "result": "hit",
        "actual": 4
      },
      {
        "label": "DELL",
        "ticker": "DELL",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 315.14달러 +5.6% - AI 서버 바스켓 폭등·FY27 AI 서버 매출 500억달러 가이던스·AI 백로그 430억달러·HPE 메모리 쇼티지 2027 가이던스·OCI 신규 수주 420억달러 후방 지지가 upside 축.",
        "result": "hit",
        "actual": 8.2
      },
      {
        "label": "GEV",
        "ticker": "GEV",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 757.90달러 +7.3% - AI 전력 바스켓 폭등·가스터빈 LTA cadence·데이터센터 전력 수요 polarity 상단·Vertiv +5.9%·FFIV +7.2% 동조·OCI 신규 수주 420억달러 후방이 upside 축.",
        "result": "hit",
        "actual": 8.6
      }
    ]
  },
  {
    "date": "2026-12-16",
    "made": "2026-12-16 07:14 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 171,700원 -2.2% - Micron Q1 FY27 12/17 HBM4 가이던스 대기 반등 공방·외국인 반도체 바스켓 재매수 cadence·금융·유통 매도 바스켓 대비 상대 디커플링이 upside 축.",
        "result": "hit",
        "actual": 1.3
      },
      {
        "label": "ORCL",
        "ticker": "ORCL",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 107.44달러 +9% - OCI 매출 +146%·구글·메타 420억달러 신규 수주 서프라이즈 모멘텀 연장·멀티 클라우드 AI 재편 서사 상단·OpenAI Stargate 커미트먼트 지지가 upside 축.",
        "result": "hit",
        "actual": 1.4
      },
      {
        "label": "MU",
        "ticker": "MU",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 756.41달러 +2.3% - 12/17 Q1 FY27 가이던스 상향 기대·HBM4 bit supply LTA·NAND ASP 상단 공방·HBM4 2배 램프업·오라클 OCI 신규 수주 420억달러 후방 지지가 upside 축.",
        "result": "hit",
        "actual": 3.6
      }
    ]
  },
  {
    "date": "2026-12-15",
    "made": "2026-12-15 07:04 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 175,500원 -0.2% 숨고르기 - 오라클 Q2 FY27 OCI 매출 +146% 구글·메타 42억달러 신규 수주로 AI 인프라 CAPEX 지속성 재확인·Micron 12/17 HBM 가이던스 기대·외국인 반도체 바스켓 복귀 공방이 upside 축.",
        "result": "miss",
        "actual": -1.8
      },
      {
        "label": "ORCL",
        "ticker": "ORCL",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 100.21달러 +3.1% - 월요일 장 마감 후 Q2 FY27 매출 221억달러 +38%·OCI +146% 컨센 상회·시간외 최대 +6% 서프라이즈 뒤 화요일 정규장 지속성 공방 상단 축.",
        "result": "hit",
        "actual": 1.5
      },
      {
        "label": "MU",
        "ticker": "MU",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 759.89달러 +0.4% - 12/17 Q1 FY27 실적 D-2 가이던스 매출 615억달러±15억달러·HBM 2027 bit supply 선계약·HBM4 2배 램프업 기대가 upside 축.",
        "result": "miss",
        "actual": -2.3
      }
    ]
  },
  {
    "date": "2026-12-14",
    "made": "2026-12-11 07:17 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 186,900원 +2.5% - 메모리 바스켓 반등 지속·외국인 순매수 복귀·HBM4 양산 cadence·DDR5 ASP 상단 재확인·Micron Q1 FY27 실적 12/17 D-day 기대가 upside 축.",
        "result": "hit",
        "actual": -0.2
      },
      {
        "label": "MU",
        "ticker": "MU",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 716.53달러 -3.1% - 메모리 바스켓 소화 뒤 Q1 FY27 실적 12/17 D-3 기대·HBM4 LTA 가이던스·Blackwell GB300 램프업 레버리지가 upside 축.",
        "result": "hit",
        "actual": 0.4
      },
      {
        "label": "MSTR",
        "ticker": "MSTR",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 65.85달러 -6.1% - BTC 47,596달러 5만달러 하회 확인·레버리지 청산 지속·BTC 트레저리 디스카운트 재확대 공방이 downside 축.",
        "result": "miss",
        "actual": 2.2
      }
    ]
  },
  {
    "date": "2026-12-10",
    "made": "2026-12-10 07:25 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 182,400원 -2.5% - 메모리 바스켓 3거래일 조정 소진, HBM4 LTA·DDR5 상단 가이던스·Micron Q1 FY26 실적 D-1 기대·외국인 저점 매수 복귀가 upside 축.",
        "result": "hit",
        "actual": 2.5
      },
      {
        "label": "COIN",
        "ticker": "COIN",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 107.63달러 +0.2% - 비트코인 50,069달러 +5.9% 5만달러 돌파·크립토 바스켓 리스크온 전염·spot ETF 월간 유입 재점화·거래대금·스테이킹 ARR 레버리지가 upside 축.",
        "result": "miss",
        "actual": -4.3
      },
      {
        "label": "삼성바이오로직스",
        "ticker": "207940",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 1,430,000원 +4.8% - CDMO 수주 cadence 가속·4공장 가동률 상향·5공장 램프업 가이던스·바이오시밀러 신규 승인·외국인 바이오 바스켓 매수 복귀가 upside 축.",
        "result": "hit",
        "actual": 2.1
      }
    ]
  },
  {
    "date": "2026-12-09",
    "made": "2026-12-09 07:22 KST",
    "predictions": [
      {
        "label": "SK하이닉스",
        "ticker": "000660",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 1,270,000원 +2.9% - 외국인 코스피 4거래일 연속 순매수·HBM4 LTA cadence·FOMC 12/10 D-1 리스크온·美 메가캡 overnight 복원이 upside 축.",
        "result": "miss",
        "actual": -2
      },
      {
        "label": "ORCL",
        "ticker": "ORCL",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 96.60달러 +1.9% - 12/9 Q2 FY27 분기 실적 D-데이 OCI ARR cadence·Stargate 3,000억달러 커미트먼트·메가캡 바스켓 복원 동행이 upside 축.",
        "result": "hit",
        "actual": 2.5
      },
      {
        "label": "FTNT",
        "ticker": "FTNT",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 182.21달러 +8.2% 급반등 - 전날 사이버보안 바스켓 디레이팅 되돌림 폭 과대, FOMC D-1 변동성·연말 리밸런싱이 mean reversion downside 축.",
        "result": "miss",
        "actual": 9.6
      }
    ]
  },
  {
    "date": "2026-12-08",
    "made": "2026-12-08 07:25 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 185,500원 -1.7% 숨고르기 - 메모리 바스켓 2주 조정 후 mean reversion, 美 Monday Close NVDA -6.2% 전염에도 외국인 매도 완화 cadence, HBM4 LTA·FOMC 12/9~10 통과 기대가 upside 축.",
        "result": "hit",
        "actual": 0.8
      },
      {
        "label": "삼성SDS",
        "ticker": "018260",
        "market": "KR",
        "direction": "down",
        "rationale": "직전 거래일 종가 262,000원 +10.1% 사상 최고 - AI 클라우드 급등 뒤 mean reversion 압력, 연말 리밸런싱·美 데이터센터 CAPEX 공방·VRT -8.8% 전염 가능성이 downside 축.",
        "result": "miss",
        "actual": 5.2
      },
      {
        "label": "NVDA",
        "ticker": "NVDA",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 130.24달러 -6.2% 급락 - 10-Q 공시 지연·material weakness 자인·SEC 조사 보도가 12/10 Q3 FY27 실적 D-2 분수령 전 downside 압력, 연말 리밸런싱이 downside 축.",
        "result": "hit",
        "actual": -5.7
      }
    ]
  }
];
채점 완료: 2026-12-17 기준 변경된 항목 있음
