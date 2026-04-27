# US Stock Trading Analyzer

미국 주식 단타/스윙 트레이딩을 위한 분석 웹사이트 템플릿입니다.

## 포함 기능

- 메인 대시보드
  - S&P 500 / Nasdaq / Dow / Russell 2000
  - VIX / DXY / 미국 10년물 / WTI
  - 시장 분위기 분류: Risk-On / Neutral / Risk-Off
- 종목 스캐너
  - 거래량 급증, 상승률, 신고가 근처, 정배열 필터
  - RSI/MACD/변동성/뉴스/시장 분위기 기반 100점 점수 시스템
  - 표시 라벨: 관심 종목 / 트레이딩 후보 / 리스크 높음
- 종목 상세
  - 가격 차트, 지지/저항, 진입/손절/목표가 후보
  - 리스크 라벨(저/중/고위험)
- 경제 흐름 분석
  - 주요 이벤트 일정
  - 긍정/중립/부정 영향 분류
- 리스크 관리/책임 고지 안내문

## 기술 스택

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Supabase

## 실행 방법

1. Node.js 20+ 설치
2. 의존성 설치
   - `npm install`
3. 환경변수 설정
   - `.env.example` 복사 후 `.env.local` 생성
4. 개발 서버 실행
   - `npm run dev`

## API 연결 구조

- `lib/providers/marketDataProvider.ts`에 `MarketDataProvider` 인터페이스 제공
- `FINNHUB_API_KEY`가 있으면 Finnhub provider 자동 사용
- 없고 `FMP_API_KEY`가 있으면 FMP provider 자동 사용
- 둘 다 없으면 Mock provider로 fallback

## 프리마켓 후보 생성 API

- `GET /api/premarket`
  - 오늘 기준 후보 목록을 즉시 생성해 JSON 반환
- `POST /api/premarket`
  - 후보 생성 후 Supabase `daily_candidates` 테이블에 upsert
  - `x-cron-token` 헤더에 `CRON_SECRET` 전달 시 보호 가능

## Supabase 설정

1. `supabase/schema.sql` 실행
2. `.env.local`에 아래 입력
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Cron(예: GitHub Actions, Vercel Cron)에서 장 시작 전 `POST /api/premarket` 호출

## 배포 (Vercel)

- `DEPLOYMENT.md` 순서대로 진행
- 배포 확인 엔드포인트:
  - `GET /api/health`
  - `GET /api/premarket`
- 자동 생성:
  - `vercel.json`의 cron이 평일 실행
  - `CRON_SECRET` 설정 시 인증 보호

## 주의

이 프로젝트는 투자 참고용 분석 도구입니다. 수익을 보장하지 않으며 최종 투자 판단은 사용자 본인 책임입니다.
