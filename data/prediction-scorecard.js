// 예측 스코어카드 — 하루 3종목 방향 예측 + 당일 prices-snapshot 자동 채점
// 최신순, 최대 7건. 에이전트가 매일 prepend + 채점 + 트리밍.
//
// direction: "up" | "down"
// result:    null(채점 전) | "hit" | "miss"
//   hit  — 예측 방향 일치 (|actual| ≥ 0.5%) OR 소폭 움직임 (|actual| < 0.5%)
//   miss — 예측 방향 반대 (|actual| ≥ 0.5%)
const PREDICTION_SCORECARD = [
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
  },
  {
    "date": "2026-12-22",
    "made": "2026-12-22 19:30 KST",
    "predictions": [
      {
        "label": "한국항공우주",
        "ticker": "047810",
        "market": "KR",
        "direction": "up",
        "rationale": "장중 108,000원 +8.4% 급등 - 방산 바스켓 외국인 매수 집중·KF-21 수출 가시성·FA-50M·사우디 PGM cadence 상단 지속이 upside 축.",
        "result": "hit",
        "actual": 6.9
      },
      {
        "label": "SK하이닉스",
        "ticker": "000660",
        "market": "KR",
        "direction": "up",
        "rationale": "장중 1,195,000원 -4.2% 약세 - 메모리 바스켓 연말 리밸런싱·HBM4 LTA·Vera Rubin cadence 복귀 공방이 과매도 반등 축.",
        "result": "miss",
        "actual": -5.2
      },
      {
        "label": "NET",
        "ticker": "NET",
        "market": "US",
        "direction": "down",
        "rationale": "장중 398달러 +6.2% 랠리 확장 - AI 에지 바스켓 상단 과매수·forward P/E 85·연말 리밸런싱 뒤 되돌림 공방이 downside 축.",
        "result": "hit",
        "actual": -2
      }
    ]
  },
  {
    "date": "2026-12-21",
    "made": "2026-12-18 07:14 KST",
    "predictions": [
      {
        "label": "LG전자",
        "ticker": "066570",
        "market": "KR",
        "direction": "up",
        "rationale": "직전 거래일 종가 161,500원 +7.8% 랠리 - CES 2027 공개 임박·AI 가전·로봇 cadence·2027 AI Home 플랫폼 로드맵·밸류 리레이팅 축이 upside 모멘텀.",
        "result": "hit",
        "actual": 0.1
      },
      {
        "label": "ARM",
        "ticker": "ARM",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 183달러 +7.1% 신고가 - 커스텀 ASIC 테마 상단·Vera Rubin cadence·Blackwell Ultra 양산·반도체·WFE 바스켓 광범 재매수 연장이 upside 축.",
        "result": "hit",
        "actual": 1.4
      },
      {
        "label": "VRT",
        "ticker": "VRT",
        "market": "US",
        "direction": "up",
        "rationale": "직전 거래일 종가 189.9달러 +4.9% - AI 데이터센터 액체냉각 침투·Dell FY27 AI 서버 500억달러 레버리지·Oracle OCI 신규 420억달러 수주 후방 지지가 upside 축.",
        "result": "hit",
        "actual": 0.8
      }
    ]
  },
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
  }
];
