// 예측 스코어카드 — 하루 3종목 방향 예측 + 당일 prices-snapshot 자동 채점
// 최신순, 최대 7건. 에이전트가 매일 prepend + 채점 + 트리밍.
//
// direction: "up" | "down"
// result:    null(채점 전) | "hit" | "miss"
//   hit  — 예측 방향 일치 (|actual| ≥ 0.5%) OR 소폭 움직임 (|actual| < 0.5%)
//   miss — 예측 방향 반대 (|actual| ≥ 0.5%)
const PREDICTION_SCORECARD = [
  {
    "date": "2027-01-04",
    "made": "2027-01-01 07:35 KST",
    "predictions": [
      {
        "label": "AMD",
        "ticker": "AMD",
        "market": "US",
        "direction": "up",
        "rationale": "12/31 조기 폐장 종가 466.25달러 -1.4% 되돌림 - 1/5 Lisa Su CES 2027 키노트 D-4 임박, Instinct MI400·EPYC Turin 양산 cadence·AI DC 커스텀 가속기 리더십 재조명이 upside 모멘텀.",
        "result": null,
        "actual": null
      },
      {
        "label": "하이브",
        "ticker": "352820",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 191,700원 +8.9% 랠리 유지 - BTS 완전체 복귀 2027 투어 티켓링·멀티 아티스트 IP 사이클·2027 1월 K-POP 투어 라인업 발표 cadence 임박이 upside 지속 모멘텀.",
        "result": null,
        "actual": null
      },
      {
        "label": "MRNA",
        "ticker": "MRNA",
        "market": "US",
        "direction": "up",
        "rationale": "12/31 조기 폐장 종가 259.11달러 -0.3% 보합 - 1/12~1/15 JPM 헬스케어 컨퍼런스 D-11 임박·mRNA 면역항암·개인화 신항원 파이프라인 IR cadence 재조명이 upside 트리거.",
        "result": null,
        "actual": null
      }
    ]
  },
  {
    "date": "2026-12-31",
    "made": "2026-12-31 07:13 KST",
    "predictions": [
      {
        "label": "NVDA",
        "ticker": "NVDA",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 137.43달러 -1.9% 이틀 연속 되돌림 - 1/1 수출법 자동 발효 D-1 소화·메가캡 혼조 바닥 다지기, 1/6 CES 2027 Jensen Huang 키노트·Vera Rubin 양산 cadence 임박이 upside 모멘텀.",
        "result": "miss",
        "actual": -2.5
      },
      {
        "label": "OKTA",
        "ticker": "OKTA",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 261.77달러 +7.9% 폭등 - 사이버보안 섹터 로테이션 리더, 단일 세션 과열·연말 모멘텀 소진·Q4 실적 1월 셋째 주 cadence 간극이 downside 평균회귀 압력.",
        "result": "miss",
        "actual": 4.8
      },
      {
        "label": "삼성바이오로직스",
        "ticker": "207940",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 1,591,000원 +8.5% 폭등 - CDMO 생물보안법 반사이익·1월 JPM 헬스케어 임박 cadence, 2027 수주 파이프라인 재점화·바이오 로테이션 지속이 upside 모멘텀 유지.",
        "result": "hit",
        "actual": 8.5
      }
    ]
  },
  {
    "date": "2026-12-30",
    "made": "2026-12-30 07:17 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 181,100원 +1.7% 반등 - 배당락 뒤 반도체 바스켓 복귀 매수·외국인 순매수 재가동, 2026 최종 거래일 cadence·1월 말 Q4 잠정실적 D-1개월 catalyst가 upside 모멘텀.",
        "result": "miss",
        "actual": -3
      },
      {
        "label": "IONQ",
        "ticker": "IONQ",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 33.47달러 +13.2% 급반등 - 세금 손실 매도 종결 bounce·NVIDIA Superion 256 재조명 cadence, 단일 세션 과열 뒤 평균회귀·연말 리밸런싱 잔여 매도 압력이 downside 모멘텀.",
        "result": "miss",
        "actual": 8.4
      },
      {
        "label": "MSTR",
        "ticker": "MSTR",
        "market": "US",
        "direction": "down",
        "rationale": "직전 거래일 종가 62.54달러 -1.7% 되돌림 - BTC 47,939달러 -2.1% 조정·48,000달러 지지 하향 이탈, 보유 BTC 트레저리 디스카운트 재확대·spot ETF 유출 잔여 공방이 downside 모멘텀.",
        "result": "hit",
        "actual": -1.6
      }
    ]
  },
  {
    "date": "2026-12-29",
    "made": "2026-12-29 07:00 KST",
    "predictions": [
      {
        "label": "안랩",
        "ticker": "053800",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 410,000원 +14.5% 폭등 - LG엔솔 사이버 공격·AhnLab AI PLUS·코스닥 시총 103→9위 모멘텀, 사이버보안 수요 폭발·배당락 수급 공백 수혜가 upside 모멘텀.",
        "result": "miss",
        "actual": -2.3
      },
      {
        "label": "셀트리온",
        "ticker": "068270",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 222,000원 +4.7% 바이오 리더십 - 짐펜트라 PBM·CT-P53 임상 3상 리더십·CDMO 생물보안법 반사이익 cadence, 메가캡 차익실현 자금 바이오 로테이션이 upside 모멘텀.",
        "result": "hit",
        "actual": 0.5
      },
      {
        "label": "ASML",
        "ticker": "ASML",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 1,380.78달러 +2.7% 급등 - EUV·High-NA 수주 cadence 부각·장비주 상대 선호 재가동, FY27 매출 상단 가이던스 분기점이 upside 모멘텀.",
        "result": "hit",
        "actual": 4.3
      }
    ]
  },
  {
    "date": "2026-12-28",
    "made": "2026-12-25 07:14 KST",
    "predictions": [
      {
        "label": "삼성전자",
        "ticker": "005930",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 183,700원 +1.6% 외국인 재매수 streak 3일차 - 美中 6개월 트루스 연장·HBM4 2027 양산·Vera Rubin cadence 상단이 upside 모멘텀.",
        "result": "miss",
        "actual": -1.7
      },
      {
        "label": "LG이노텍",
        "ticker": "011070",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 369,000원 +7.4% 애플향 분기 매출 레코드 - 美中 트루스 연장·카메라·FC-BGA 수주 확대 cadence 상단이 upside 모멘텀.",
        "result": "miss",
        "actual": -6.4
      },
      {
        "label": "MSFT",
        "ticker": "MSFT",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 464.28달러 +0.9% 랠리 - Santa 랠리 창구 개시·美中 6개월 트루스 연장·Azure OpenAI 매출 가속·Copilot ARR cadence 상단이 upside 모멘텀.",
        "result": "hit",
        "actual": 1.4
      }
    ]
  },
  {
    "date": "2026-12-24",
    "made": "2026-12-24 07:28 KST",
    "predictions": [
      {
        "label": "현대건설",
        "ticker": "000720",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 91,400원 +8.6% 리더 - 건설 바스켓 외국인 집중 매수·중동 EPC·원전 EPC·연말 재정 선집행 cadence 상단이 upside 모멘텀.",
        "result": "miss",
        "actual": -0.5
      },
      {
        "label": "두산에너빌리티",
        "ticker": "034020",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 55,900원 +7.7% 원전 랠리 2일차 - 체코·폴란드 APR1400 수주 집행·AI 전력 수요·HVDC cadence 상단이 upside 모멘텀.",
        "result": "miss",
        "actual": -1.8
      },
      {
        "label": "UUUU",
        "ticker": "UUUU",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 6.41달러 +5.3% 우라늄 급등 - AI 데이터센터 전력 후방·SMR 2028 상용화·IRA 세액공제 cadence 상단이 upside 모멘텀.",
        "result": "miss",
        "actual": -2.4
      }
    ]
  },
  {
    "date": "2026-12-23",
    "made": "2026-12-23 07:25 KST",
    "predictions": [
      {
        "label": "한국항공우주",
        "ticker": "047810",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 106,500원 +6.9% 랠리 2일차 - 방산·우주 바스켓 외국인 집중 streak·KF-21 수출·사우디 PGM·美 Navy 300척 cadence 상단이 upside 모멘텀.",
        "result": "hit",
        "actual": 3.6
      },
      {
        "label": "삼성SDI",
        "ticker": "006400",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 441,000원 -6.2% 약세 2일차 - 2차전지 바스켓 되돌림 뒤 과매도 반등·46파이·BMW 2027 LTA 중기 축이 upside 반전 축.",
        "result": "hit",
        "actual": 0.2
      },
      {
        "label": "AMAT",
        "ticker": "AMAT",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 294.5달러 -7.3% 폭락 - WFE 바스켓 매도 집중 뒤 과매도·HBM4·EUV 수주·2027 CAPEX 상단 중기 축이 upside 반전 축.",
        "result": "hit",
        "actual": 0.3
      }
    ]
  }
];
