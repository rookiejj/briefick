const updates = [
  {
    "date": "2026-12-05 07:15 KST",
    "summary": "NVIDIA 138달러 -8.3% 금요일 급락 - OpenAI 매출 정체 보도가 리레이팅 직격\n필라델피아 반도체지수 -7%대 - 2026년 6월 이후 최악 하루, 1조달러 시총 증발\nBroadcom·AMD·ARM -8~10% 동반 - 맞춤형 ASIC·AI 가속기 서사 재검증\n방산·헬스케어 상대 방어 - LMT·RTX·GD 플러스 마감, 안전 섹터 로테이션\nFOMC 12/9~10 D-2 세팅 - 25bp 인하·점도표·파월 발언이 복원 분수령",
    "changes": [
      {
        "time": "2026-12-05 07:15 KST",
        "type": "AI 가속기 급락",
        "sector": "AI 플랫폼",
        "detail": "NVIDIA(NVDA)·Oracle(ORCL)·AMD·ARM. 138.02달러 -8.3%·100.52달러 -6.7%·446.80달러 -8.9%·161.57달러 -10.1% 금요일 종가 확정·OpenAI 연 환산 매출 500억달러 2개월 정체 보도·목표 대비 20% 미달·펀딩 라운드 축소·SoftBank 10% 급락 전염·필라델피아 반도체지수 -7%대 2026년 6월 이후 최악·NVDA 12/10 Q3 FY27 분기 실적 D-5·Oracle 12/9 Q2 FY26 실적 D-4가 축. Blackwell GB300 램프업·Vera Rubin 선적 cadence·HBM4 공급체인·Stargate 5,000억달러 CAPEX·Pentagon 수주 가이던스가 중기 서사, OpenAI 매출 정체·Oracle 서클럴 파이낸싱 공방·AI 수요 포화 공방·연말 리밸런싱·AI 밸류 디레이팅이 반대 서사. 밸류 렌즈로는 NVDA forward P/E 27·ORCL 24 리레이팅 축, 플로우 렌즈로는 AI 가속기 바스켓 1조달러 시총 증발 축, 시나리오 렌즈로는 NVDA 12/10 분기·Oracle 12/9 분기·FOMC 12/9~10이 AI 가속기 리더십 복원 분수령."
      },
      {
        "time": "2026-12-05 07:15 KST",
        "type": "반도체 장비 조정",
        "sector": "반도체",
        "detail": "Broadcom(AVGO)·Micron(MU)·TSM·ASML·Lam Research(LRCX)·Applied Materials(AMAT). 315.53달러 -8.3%·712.00달러 -6.5%·359.24달러 -4.5%·1,330달러대·190달러대·180달러대 금요일 종가 확정·맞춤형 ASIC 서사 리레이팅·하이퍼스케일러 CAPEX 가시성 공방·HBM4 공급체인은 중기 서사 유지·메모리 수퍼사이클 피크아웃 공방이 축. HBM4 LTA·Vera Rubin 램프업·N2·N3E 수주·EUV·High-NA·WFE 바스켓 2027 CAPEX 가이던스가 중기 서사, OpenAI 매출 정체·AI CAPEX 가시성 공방·메모리 사이클 피크아웃·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 AVGO forward P/E 28·MU 15·TSM 22 재검증 축, 플로우 렌즈로는 반도체 바스켓 매도 집중 축, 시나리오 렌즈로는 AVGO FY27 가이던스·MU HBM4 LTA·N2 수주 cadence가 반도체 리더십 분수령."
      },
      {
        "time": "2026-12-05 07:15 KST",
        "type": "방어 섹터 로테이션",
        "sector": "방산",
        "detail": "Lockheed Martin(LMT)·RTX·General Dynamics(GD)·Northrop Grumman(NOC)·L3Harris(LHX). 627.89달러 +1.6%·209.09달러 +1.7%·382.15달러 +2.1%·593.16달러 +1.3%·240달러대 금요일 종가 확정·AI 매출 공방과 디커플링·안전 섹터 로테이션 집중·Pentagon FY27 CAPEX 가이던스·NATO 수출 cadence·방산 ETF 자금 유입 가속이 축. Pentagon FY27 CAPEX·NATO 2.5% GDP·GLSDB·NGAD·Trident SSBN·AEGIS BMD 수출이 중기 서사, 지수 급락 이후 반등 공방·연말 유동성 공백·EU 방산 조달 공방이 반대 서사. 밸류 렌즈로는 LMT forward P/E 19·RTX 23·GD 20 재검증 축, 플로우 렌즈로는 방산 바스켓 매수 복귀 축, 시나리오 렌즈로는 Pentagon FY27·NATO 2.5% GDP 집행이 방산 아웃퍼폼 분수령."
      },
      {
        "time": "2026-12-05 07:15 KST",
        "type": "사이버보안 모멘텀",
        "sector": "사이버보안",
        "detail": "Palo Alto(PANW)·CrowdStrike(CRWD)·Zscaler(ZS)·Cloudflare(NET)·Rubrik(RBRK)·F5(FFIV). 462.52달러 +14.3%·271.08달러 +13.3%·301.51달러 +13.8%·373.32달러 +13.1%·118.68달러 +16.3%·391.35달러 +18% 목요일 마감 뒤 모멘텀 연장 공방·NSA 포스트양자 암호 경고 집행 cadence·CIBR ETF +8.3% 2025년 4월 이후 최고·AI 에이전트 보안 수요·제로트러스트 침투 가속이 축. AI 에이전트 보안·제로트러스트 침투·NIS2 EU 규제 준수·Pentagon Zero Trust·Applied Compute 통합 ARR이 중기 서사, 연말 차익실현 공방·SaaS 지출 둔화 공방·사이버보안 밸류 과열 공방·신규 라이선스 포화가 반대 서사. 밸류 렌즈로는 PANW forward P/E 56·CRWD 70 재검증 축, 플로우 렌즈로는 사이버보안 바스켓 매수 모멘텀 축, 시나리오 렌즈로는 Q3 FY27 ARR 가이던스·연말 보안 CAPEX 집행이 사이버보안 리더십 분수령."
      },
      {
        "time": "2026-12-05 07:15 KST",
        "type": "주말 FOMC 세팅",
        "sector": "금융·은행",
        "detail": "JPMorgan(JPM)·Bank of America(BAC)·Goldman Sachs(GS)·Wells Fargo(WFC)·Citigroup(C). 319.86달러 -0.3%·47.04달러 -0.3%·827.13달러 -1.8%·175달러대·96달러대 금요일 종가 확정·대형은행 바스켓 상대 방어·FOMC 12/9~10 D-2 접근·11월 NFP 발표 임박·25bp 인하 선반영·점도표·2027 경로 공방·파월 기자회견 가이던스가 축. FOMC 25bp 인하 선반영·금리 커브 정상화·M&A 2027 pipeline·IB 수수료 수익 복원·배당·자사주 가이던스가 중기 서사, NFP 서프라이즈 공방·FOMC 매파 서프라이즈·크레딧 사이클·연말 유동성 공백이 반대 서사. 밸류 렌즈로는 JPM forward P/E 14·GS 13·BAC 13 재검증 축, 플로우 렌즈로는 대형은행 바스켓 상대 방어 축, 시나리오 렌즈로는 11월 NFP·FOMC 12/9~10 인하 집행·점도표가 대형은행 리더십 분수령."
      }
    ]
  }
];
