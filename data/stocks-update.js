const updates = [
  {
    "date": "2026-12-07 19:10 KST",
    "summary": "나스닥 -2.37% Friday Close - OpenAI 매출 공방이 AI 직격\nNVDA 139달러·AMD 451달러 - Monday 반등 공방이 주간 분수령\nORCL Q2 D-2·NVDA Q3 D-3 - AI 가속기 리더십 재검증 이벤트\nS +20% 사이버보안 아웃라이어 - 컨센 상회·가이던스 상향 모멘텀\nFOMC D-2 25bp 인하 선반영 - 점도표가 Fed 2027 경로 축",
    "changes": [
      {
        "time": "2026-12-07 19:10 KST",
        "type": "주간 이벤트 세팅",
        "sector": "AI 플랫폼",
        "detail": "NVIDIA(NVDA)·Oracle(ORCL)·AMD·ARM. Friday Close 138.81달러·97.52달러·451.14달러·161.39달러로 -4~-10%대 마감·NVDA Q3 FY27 12/10 분기·ORCL Q2 FY26 12/9 분기·FOMC 12/9~10이 주간 3대 이벤트·NVDA 10-Q 지연 공시·material weakness 자인·Jensen Huang CEO 상원 은행위 증언·OpenAI 11월 연 환산 매출 500억달러 Q4 목표 20% 미달 보도가 축. Blackwell GB300·Vera Rubin 선적 cadence·HBM4 공급체인·Stargate CAPEX·Pentagon 수주·ORCL 멀티클라우드 ARR·AMD MI400 cadence가 중기 서사, OpenAI 매출 정체·NVDA 10-Q 지연·수출통제 조사·AI CAPEX 둔화 공방·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 NVDA forward P/E 27·ORCL 24·AMD 25 재검증 축, 플로우 렌즈로는 AI 가속기 바스켓 매수 복귀 축, 시나리오 렌즈로는 ORCL 12/9 분기·NVDA 12/10 분기·FOMC 25bp 인하가 AI 가속기 리더십 복원 분수령."
      },
      {
        "time": "2026-12-07 19:10 KST",
        "type": "반도체 장비 조정",
        "sector": "반도체",
        "detail": "Broadcom(AVGO)·Micron(MU)·TSMC(TSM)·ASML·Lam Research(LRCX)·Applied Materials(AMAT). Friday Close 317.18달러·727.08달러·358.41달러·1,323달러·196.50달러·321.60달러로 -3~-8%대 디레이팅·맞춤형 ASIC 서사 리레이팅·하이퍼스케일러 2027 CAPEX 가시성 공방·Micron Q1 FY26 12/17 분기 가이던스·HBM4 LTA는 중기 서사 유지가 축. HBM4 LTA·Vera Rubin 램프업·N2·N3E 수주·EUV·High-NA·WFE 바스켓 2027 CAPEX가 중기 서사, OpenAI 매출 정체·AI CAPEX 둔화 공방·메모리 사이클 피크아웃·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 AVGO forward P/E 28·MU 15·TSM 22 재검증 축, 플로우 렌즈로는 반도체 바스켓 매도 집중 축, 시나리오 렌즈로는 AVGO FY27 가이던스·MU HBM4 LTA·N2 수주 cadence가 반도체 리더십 분수령."
      },
      {
        "time": "2026-12-07 19:10 KST",
        "type": "사이버보안 아웃라이어",
        "sector": "사이버보안",
        "detail": "SentinelOne(S)·Fortinet(FTNT)·Cloudflare(NET)·CrowdStrike(CRWD)·Palo Alto Networks(PANW). Friday Close 31.89달러 +20%·178.25달러 +8.3%·384.01달러 +2.8%·267.31달러 -1.6%·466.61달러 +1%로 사이버보안 바스켓이 지수 급락 역행 아웃퍼폼·S Q3 FY26 매출 2.59억달러 컨센 상회·FY26 가이던스 10억달러 상향·자사주 3억달러 추가 승인·FTNT 분기 가이던스 상향·NSA 12/2 포스트양자 암호 경고가 사이버보안 심리 선행이 축. S FY27 ARR cadence·AI 에이전트 보안·CASB·SASE·EDR·NDR 통합·포스트양자 암호 전환·K8s 보안이 중기 서사, 성장주 밸류 디레이팅·클라우드 CAPEX 공방·AI 보안 비용 효율 공방이 반대 서사. 밸류 렌즈로는 CRWD forward P/E 65·PANW 50·NET 150 재검증 축, 플로우 렌즈로는 사이버보안 바스켓 상대 매수 집중 축, 시나리오 렌즈로는 S FY27 ARR 가이던스·NSA 포스트양자 가이드라인·엔터프라이즈 AI 보안 침투가 사이버보안 리더십 분수령."
      },
      {
        "time": "2026-12-07 19:10 KST",
        "type": "방어 섹터 매수",
        "sector": "방산",
        "detail": "Lockheed Martin(LMT)·RTX·General Dynamics(GD)·Northrop Grumman(NOC)·HII. Friday Close 627.11달러 +1.4%·206.26달러 +0.4%·377.11달러 +0.8%·586.80달러 +0.2%·315.12달러 +1.3%로 지수 급락 대비 플러스 마감·AI 매출 공방과 디커플링·Pentagon FY27 CAPEX·NATO 수출 cadence·방산 ETF 자금 유입 가속·우크라이나 실전 레퍼런스가 축. Pentagon FY27 CAPEX·NATO 2.5% GDP·GLSDB·NGAD·Trident SSBN·AEGIS BMD 수출·Columbia-class SSBN 생산 cadence가 중기 서사, 지수 급락 뒤 반등 공방·연말 유동성 공백·EU 방산 조달 공방이 반대 서사. 밸류 렌즈로는 LMT forward P/E 19·RTX 23·GD 20 재검증 축, 플로우 렌즈로는 방산 바스켓 매수 복귀 축, 시나리오 렌즈로는 Pentagon FY27·NATO 2.5% GDP 집행이 방산 아웃퍼폼 분수령."
      },
      {
        "time": "2026-12-07 19:10 KST",
        "type": "FOMC 세팅",
        "sector": "금융·은행",
        "detail": "JPMorgan(JPM)·Bank of America(BAC)·Goldman Sachs(GS)·Wells Fargo(WFC)·Citigroup(C). Friday Close 317.85달러 -1%·46.80달러 -0.8%·819.50달러 -2.7%·80.59달러 -0.6%·116.59달러 -0.9%로 대형은행 바스켓 상대 방어·FOMC 12/9~10 D-2 접근·CME FedWatch 25bp 인하 99.8% 선반영·점도표·2027 경로 공방·파월 기자회견 가이던스가 축. FOMC 25bp 인하 선반영·금리 커브 정상화·M&A 2027 pipeline·IB 수수료 수익 복원·배당·자사주 가이던스가 중기 서사, 11월 NFP 서프라이즈 공방·FOMC 매파 서프라이즈·크레딧 사이클·연말 유동성 공백이 반대 서사. 밸류 렌즈로는 JPM forward P/E 14·GS 13·BAC 13 재검증 축, 플로우 렌즈로는 대형은행 바스켓 상대 방어 축, 시나리오 렌즈로는 11월 NFP·FOMC 12/9~10 인하 집행·점도표가 대형은행 리더십 분수령."
      }
    ]
  }
];
