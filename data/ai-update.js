const UPDATES = [
  {
    "date": "2026-12-08 07:15 KST",
    "summary": "NVIDIA 10-Q 공시 지연·SEC 조사 - 12/10 Q3 실적 D-2 분수령\nOracle Q2 FY26 D-1 - OpenAI 서클럴 파이낸싱 재검증 쇼타임\nAnthropic Claude Opus 5 공개 임박 - SWE-bench 리더십 재점화\nGoogle Gemini 3 Deep Think Ultra 전개 - TPU 다변화 레퍼런스 확대\nMeta Llama 5·xAI Grok 4.5 cadence - AI 광고 ARR·Colossus-2 모멘텀",
    "entries": [
      {
        "time": "2026-12-08 07:15 KST",
        "type": "거버넌스",
        "text": "NVIDIA. 12/10 Q3 FY27 분기 실적 D-2 접근·10-Q Q3 FY27 분기 보고서 제출 지연 공시·material weakness in internal controls 자인·Monday Close 130.24달러 -6.2% 급락 지속·SEC 조사 보도·Jensen Huang CEO 수출통제 조사·싱가포르 매출 재검증·12/3 상원 은행위 증언·중국 AI 칩 유용 의혹이 축. Blackwell GB300 램프업·Vera Rubin 선적 cadence·HBM4 공급체인·Stargate CAPEX·Pentagon 수주가 중기 서사, 10-Q 지연·SEC 조사·수출통제 조사·material weakness·China 수출 규제 재연·AI 가속기 수요 포화 공방이 반대 서사. 밸류 렌즈로는 NVDA forward P/E 26 리레이팅 축, 시나리오 렌즈로는 12/10 분기 실적·Q4 FY27 가이던스·10-Q 재제출·SEC 조사 결론이 NVIDIA 리더십 복원 분수령."
      },
      {
        "time": "2026-12-08 07:15 KST",
        "type": "펀딩",
        "text": "OpenAI. 연 환산 매출 500억달러대 2개월 정체·Q4 목표 20% 미달·펀딩 라운드 축소·목표 밸류 하향 조정·Oracle 서클럴 파이낸싱 공방·Anthropic 경쟁 반사이익 공방이 축·ORCL 12/9 Q2 FY26 분기가 OpenAI 서클럴 파이낸싱 재검증 시점. GPT-5.5 공개 cadence·Sora 2 API 침투·멀티모달 reasoning 통합·ChatGPT 10억 MAU 돌파·Stargate 5,000억달러 CAPEX·Pentagon 수주 레퍼런스가 중기 서사, 매출 20% 미달·컴퓨트 커미트먼트 6,650억달러·Nvidia 투자자·공급자 3중 역할·Anthropic 경쟁·AI 거버넌스 공방이 반대 서사. 밸류 렌즈로는 OpenAI 밸류 하향 조정 forward P/S 재검증 축, 플로우 렌즈로는 세컨더리 디스카운트 공방 축, 시나리오 렌즈로는 Q4 매출 가이던스·GPT-5.5 공개·Stargate 집행·ORCL Q2 분기가 OpenAI 리더십 분수령."
      },
      {
        "time": "2026-12-08 07:15 KST",
        "type": "경쟁",
        "text": "Anthropic. 9,650억달러 밸류 유지·OpenAI 매출 500억달러 2개월 정체·NVIDIA 10-Q 지연·SEC 조사 두 축의 상대 반사이익 공방·Claude Opus 5 공개 임박·SWE-bench·OSWorld·Terminal-bench 리더십·엔터프라이즈 ARR 150억달러 cadence·Amazon Trainium3 공동 설계·2027 IPO ANT 티커 가이던스가 축. Claude Opus 5 공식 공개·엔터프라이즈 ARR cadence·AWS Trainium3 램프업·2027 IPO·Claude Code 침투 가속이 중기 서사, OpenAI GPT-5.5 경쟁·Google Gemini 3 Deep Think Ultra 경쟁·xAI Grok 4.5 경쟁·Meta Llama 5 경쟁·AI 거버넌스 공방이 반대 서사. 밸류 렌즈로는 Anthropic 9,650억달러 밸류 forward P/S 재검증 축, 시나리오 렌즈로는 Claude Opus 5 공개·SWE-bench 리더십·Trainium3 램프업이 Anthropic 리더십 분수령."
      },
      {
        "time": "2026-12-08 07:15 KST",
        "type": "모델 출시",
        "text": "Google DeepMind. Gemini 3 Deep Think Ultra 전개 가속·Monday Close GOOGL 288.52달러 +1.2% 메가캡 상대 아웃퍼폼·TPU v6 외부 공급 레퍼런스 확대·Meta·Anthropic·Salesforce 다변화 cadence·DeepMind 수학·과학 벤치마크 리더십·AlphaProof 2.0·Gemini Workspace 침투가 축. Gemini 3 Deep Think Ultra 공식 전개·TPU v6 3자 공급 cadence·Gemini Workspace 엔터프라이즈 ARR·DeepMind AlphaProof 2.0·Waymo 자율주행 FSD 레퍼런스가 중기 서사, OpenAI GPT-5.5 경쟁·Anthropic Claude Opus 5 경쟁·EU AI Act 1월 시행·반독점 공방이 반대 서사. 밸류 렌즈로는 GOOGL forward P/E 22 재검증 축, 시나리오 렌즈로는 Gemini 3 Deep Think·TPU v6 공급 cadence·AlphaProof 2.0 공개가 Google DeepMind 리더십 분수령."
      },
      {
        "time": "2026-12-08 07:15 KST",
        "type": "모델 출시 예정",
        "text": "Meta AI. Llama 5 오픈소스 공개 임박 cadence·Monday Close META 651.55달러 +4.1% 지수 급락 역행 아웃퍼폼·AI 광고 ARR 가속·Behemoth 2T 파라미터 모델 가이던스·Scout·Maverick MoE 아키텍처·멀티모달 reasoning 통합·Instagram·WhatsApp Meta AI 통합 침투·Ray-Ban Meta 2세대 에이전트 레퍼런스가 축. Llama 5 공식 공개·Behemoth 2T 가이던스·AI 광고 ARR cadence·Ray-Ban Meta 침투·AR 글래스 Orion 2027 가이던스가 중기 서사, Anthropic Claude Opus 5 경쟁·OpenAI GPT-5.5 경쟁·Google Gemini 3 경쟁·EU AI Act 1월 시행이 반대 서사. 밸류 렌즈로는 Meta forward P/E 28 재검증 축, 시나리오 렌즈로는 Llama 5 공개·Behemoth 2T 가이던스·AI 광고 ARR 가속이 Meta AI 리더십 분수령."
      }
    ]
  }
];
