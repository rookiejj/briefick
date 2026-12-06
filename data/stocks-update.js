const updates = [
  {
    "date": "2026-12-07 07:08 KST",
    "summary": "나스닥 -2.37% 급락 마감 - OpenAI 매출 정체 보도가 AI 밸류체인 직격\nNVIDIA 138달러 -8.3% - 필라델피아 반도체 2026년 6월 이후 최악 세션\nNVDA 10-Q 지연 공시 - 재무 통제 약점 자인, 수출통제 조사 리스크 재점화\nFOMC 12/9~10·NVDA 12/10 분기 - 저점 복원 분수령\n방산 상대 방어 - LMT·RTX·GD 플러스 마감 안전 섹터 로테이션",
    "changes": [
      {
        "time": "2026-12-07 07:08 KST",
        "type": "월요일 개장 세팅",
        "sector": "AI 플랫폼",
        "detail": "NVIDIA(NVDA)·Oracle(ORCL)·AMD·ARM. 직전 거래일 종가 138.02달러·100.52달러·446.80달러·161.57달러로 -6.7%~-10.1% 급락 마감·NVDA가 10-Q 분기 보고서 제출 지연 공시·재무 통제 material weakness 자인·Jensen Huang CEO의 상원 은행위 증언·수출통제 조사·싱가포르 매출 공방이 축·OpenAI 11월 연 환산 500억달러로 Q4 목표 20% 미달·SoftBank -7.1% 전염이 결합. Blackwell GB300·Vera Rubin 선적 cadence·HBM4 공급체인·Stargate CAPEX·Pentagon 수주가 중기 서사, OpenAI 매출 정체·NVDA 10-Q 지연·수출통제 조사·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 NVDA forward P/E 27·ORCL 24 재검증 축, 플로우 렌즈로는 AI 가속기 바스켓 1조달러 시총 증발 뒤 복원 축, 시나리오 렌즈로는 NVDA 12/10 분기·ORCL 12/9 분기·FOMC 12/9~10이 AI 가속기 리더십 복원 분수령."
      },
      {
        "time": "2026-12-07 07:08 KST",
        "type": "반도체 장비 조정",
        "sector": "반도체",
        "detail": "Broadcom(AVGO)·Micron(MU)·TSMC(TSM)·ASML·Lam Research(LRCX)·Applied Materials(AMAT). 직전 거래일 종가 315.53달러·712달러·359.24달러·1,332달러·196.06달러·321.44달러로 -2.6%~-8.3% 디레이팅·맞춤형 ASIC 서사 리레이팅·하이퍼스케일러 CAPEX 가시성 공방·Micron Q1 FY26 분기 12월 중순 발표·HBM4 LTA는 중기 서사 유지가 축. HBM4 LTA·Vera Rubin 램프업·N2·N3E 수주·EUV·High-NA·WFE 바스켓 2027 CAPEX 가이던스가 중기 서사, OpenAI 매출 정체·AI CAPEX 둔화 공방·메모리 사이클 피크아웃·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 AVGO forward P/E 28·MU 15·TSM 22 재검증 축, 플로우 렌즈로는 반도체 바스켓 매도 집중 축, 시나리오 렌즈로는 AVGO FY27 가이던스·MU HBM4 LTA·N2 수주 cadence가 반도체 리더십 분수령."
      },
      {
        "time": "2026-12-07 07:08 KST",
        "type": "AI 전력 디레이팅",
        "sector": "전력·그리드",
        "detail": "GE Vernova(GEV)·Vistra(VST)·Constellation(CEG). 직전 거래일 종가 782.34달러·129.34달러·251.96달러로 -3.3%~-7.0% 동반 디레이팅·AI DC CAPEX 가시성 공방이 축·데이터센터 발주 cadence·초고압 변압기 LTA·AI DC PPA 수주가 중기 서사. 데이터센터 발주 cadence·HVDC 해외 수주·AI DC PPA·원자력 PPA 체결 cadence가 중기 서사, OpenAI 매출 정체·AI DC CAPEX 둔화 공방·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 GEV forward P/E 42·VST 20·CEG 28 재검증 축, 플로우 렌즈로는 AI 전력 바스켓 매도 집중 축, 시나리오 렌즈로는 하이퍼스케일러 2027 CAPEX 가이던스·AI DC PPA 집행이 전력주 반등 분수령."
      },
      {
        "time": "2026-12-07 07:08 KST",
        "type": "방어 섹터 로테이션",
        "sector": "방산",
        "detail": "Lockheed Martin(LMT)·RTX·General Dynamics(GD)·Northrop Grumman(NOC)·L3Harris(LHX). 직전 거래일 종가 627.89달러·209.09달러·382.15달러·593.16달러·240달러대로 지수 급락 대비 플러스 마감·AI 매출 공방과 디커플링·Pentagon FY27 CAPEX 가이던스·NATO 수출 cadence·방산 ETF 자금 유입 가속이 축. Pentagon FY27 CAPEX·NATO 2.5% GDP·GLSDB·NGAD·Trident SSBN·AEGIS BMD 수출이 중기 서사, 지수 급락 뒤 반등 공방·연말 유동성 공백·EU 방산 조달 공방이 반대 서사. 밸류 렌즈로는 LMT forward P/E 19·RTX 23·GD 20 재검증 축, 플로우 렌즈로는 방산 바스켓 매수 복귀 축, 시나리오 렌즈로는 Pentagon FY27·NATO 2.5% GDP 집행이 방산 아웃퍼폼 분수령."
      },
      {
        "time": "2026-12-07 07:08 KST",
        "type": "FOMC 세팅",
        "sector": "금융·은행",
        "detail": "JPMorgan(JPM)·Bank of America(BAC)·Goldman Sachs(GS)·Wells Fargo(WFC)·Citigroup(C). 직전 거래일 종가 319.86달러·47.04달러·827.13달러·175달러대·96달러대로 대형은행 바스켓 상대 방어·FOMC 12/9~10 D-2 접근·CME FedWatch 25bp 인하 99.8% 선반영·점도표·2027 경로 공방·파월 기자회견 가이던스·11월 NFP 발표 임박이 축. FOMC 25bp 인하 선반영·금리 커브 정상화·M&A 2027 pipeline·IB 수수료 수익 복원·배당·자사주 가이던스가 중기 서사, NFP 서프라이즈 공방·FOMC 매파 서프라이즈·크레딧 사이클·연말 유동성 공백이 반대 서사. 밸류 렌즈로는 JPM forward P/E 14·GS 13·BAC 13 재검증 축, 플로우 렌즈로는 대형은행 바스켓 상대 방어 축, 시나리오 렌즈로는 11월 NFP·FOMC 12/9~10 인하 집행·점도표가 대형은행 리더십 분수령."
      }
    ]
  }
];
