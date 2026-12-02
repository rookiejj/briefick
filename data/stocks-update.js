const updates = [
  {
    "date": "2026-12-03 07:15 KST",
    "summary": "NVDA 151달러 -3.2% 조정 - 12/10 분기 실적 D-7, AI 가속기 바스켓 매물 소화\nMongoDB -16.4% 급락 - NetApp 동반 약세, SaaS·스토리지 바스켓 디레이팅\n모더나 255달러 +7.1% 급등 - 암젠·릴리 동반 강세, 바이오·헬스케어 바스켓 매수 복귀\n퀀타서비스 +4.3% 랠리 - 콘스텔레이션 동반 강세, 전력·그리드 AI DC 수요 레버리지\n인텔 -4.7% 급락 - ARM·TSM 동반 약세, 반도체 바스켓 조정 지속",
    "changes": [
      {
        "time": "2026-12-03 07:15 KST",
        "type": "AI 가속기 조정",
        "sector": "AI 플랫폼",
        "detail": "NVIDIA(NVDA)·AMD·Oracle(ORCL)·ARM. 151.41달러 -3.2%·457.54달러 -1.3%·106.79달러 -2.2%·174.83달러 -2.6% 화요일 마감·12/10 Q3 FY27 분기 실적 D-7 매물 소화·Vera Rubin 선적 가이던스 대기·HBM4 공급체인 분수령·AI 밸류에이션 공방·연말 유동성 공백이 축. Blackwell GB300 램프업·Vera Rubin 선적 cadence·HBM4 공급체인 다변화·AI 데이터센터 CAPEX·Stargate $500B 집행·Pentagon 수주 가이던스가 중기 서사, AI 가속기 수요 포화 공방·메모리 사이클 피크아웃·China 수출 규제 재연·연말 리밸런싱·AI 밸류 디레이팅이 반대 서사. 밸류 렌즈로는 NVDA forward P/E 32·AMD 45·ORCL 28 재검증 축, 시나리오 렌즈로는 12/10 NVDA 분기·Vera Rubin 선적·FOMC 12/9~10이 AI 가속기 리더십 분수령."
      },
      {
        "time": "2026-12-03 07:15 KST",
        "type": "SaaS 급락",
        "sector": "사이버보안",
        "detail": "MongoDB(MDB)·NetApp(NTAP). 280.81달러 -16.4%·168.02달러 -6.5% 화요일 급락·Q3 실적 가이던스 혼조·클라우드 지출 둔화 공방·SaaS 바스켓 차익실현·엔터프라이즈 IT 지출 재조정이 축. AI 데이터·벡터 DB 침투·AI 스토리지 수요·엔터프라이즈 ARR cadence·멀티클라우드 침투·AI 에이전트 데이터 레이어가 중기 서사, 클라우드 지출 둔화 공방·CRM·DB·스토리지 밸류 디레이팅·연말 리밸런싱·SaaS 피크 공방이 반대 서사. 밸류 렌즈로는 MDB forward P/S 12·NTAP forward P/E 18 재검증 축, 플로우 렌즈로는 SaaS 바스켓 매도 2거래일 축, 시나리오 렌즈로는 Q4 가이던스·AI 데이터 레이어 침투·엔터프라이즈 ARR cadence가 SaaS 리더십 분수령."
      },
      {
        "time": "2026-12-03 07:15 KST",
        "type": "바이오 랠리",
        "sector": "바이오·헬스케어",
        "detail": "Moderna(MRNA)·Amgen(AMGN)·Lilly(LLY). 255.38달러 +7.1%·484.93달러 +3.9%·1,419.51달러 +3.1% 화요일 마감·바이오·헬스케어 바스켓 매수 복귀·GLP-1 비만치료제 서프라이즈·mRNA 파이프라인 재평가·FDA 승인 cadence·보험사 커버리지 확대가 축. GLP-1 비만치료제 처방 cadence·mRNA 암 백신 Phase 3·개인화 암 백신 가이던스·Medicare 커버리지·Novo·Lilly 과점 재편이 중기 서사, 약가 공방·Medicare 협상·GLP-1 특허 공방·제네릭 침투 공방·연말 유동성 공백이 반대 서사. 밸류 렌즈로는 LLY forward P/E 55·AMGN 18·MRNA EV/sales 5 재검증 축, 플로우 렌즈로는 바이오·헬스케어 바스켓 매수 복귀 축, 시나리오 렌즈로는 FDA 승인·GLP-1 처방 cadence·Medicare 커버리지 확대가 바이오 리더십 분수령."
      },
      {
        "time": "2026-12-03 07:15 KST",
        "type": "전력·그리드 랠리",
        "sector": "전력·그리드",
        "detail": "Quanta Services(PWR)·Constellation(CEG)·Vistra(VST)·NextEra(NEE). 680.44달러 +4.3%·260.47달러 +2.8%·133.95달러 +2.2%·87.50달러 +2.1% 화요일 마감·전력·그리드 바스켓 매수 복귀·AI 데이터센터 전력 수요 레버리지·美 그리드 노후 대체 CAPEX·원자력 PPA 가이던스가 축. AI DC 전력 수요·원자력 PPA 체결·그리드 노후 대체·Transmission EPC 수주·탈탄소 전환 CAPEX가 중기 서사, 금리 재상승 공방·PPA 가격 공방·원자력 규제 공방·연말 리밸런싱이 반대 서사. 밸류 렌즈로는 PWR forward P/E 32·CEG 28·VST 25 재검증 축, 플로우 렌즈로는 전력·그리드 바스켓 매수 복귀 축, 시나리오 렌즈로는 AI DC CAPEX·원자력 PPA·그리드 수주 cadence가 전력 리더십 분수령."
      }
    ]
  }
];
