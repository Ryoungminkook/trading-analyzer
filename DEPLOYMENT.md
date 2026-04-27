# Deployment Guide (Vercel + Supabase)

## 1) Supabase 준비

1. Supabase 프로젝트 생성
2. SQL Editor에서 `supabase/schema.sql` 실행
3. Project Settings > API에서 아래 값 복사
   - `Project URL`
   - `anon public key`

## 2) GitHub 업로드

로컬에서 저장소 생성 후 코드 push:

- `git init`
- `git add .`
- `git commit -m "Initial trading analyzer app"`
- GitHub 새 repo 생성 후 push

## 3) Vercel 배포

1. Vercel에서 GitHub repo Import
2. Framework는 Next.js 자동 감지
3. Environment Variables 입력:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `FINNHUB_API_KEY` (선택)
   - `FMP_API_KEY` (선택)
   - `CRON_SECRET` (필수 권장)
4. Deploy 클릭

## 4) 배포 후 확인

- `https://<your-domain>/api/health` 응답 확인
- `https://<your-domain>/api/premarket` 후보 생성 응답 확인

## 5) 자동 실행(Cron)

- `vercel.json`의 cron이 평일 자동 호출
- `CRON_SECRET`이 있으면 Vercel Cron 요청의 Bearer 토큰으로 인증됨
- 현재 스케줄 `0 21 * * 1-5`는 UTC 기준 (미 동부 장전 시간에 맞춰 조정 필요)

## 6) 운영 팁

- API limit 초과 대비: provider fallback 유지
- 에러 모니터링: Vercel Functions 로그 확인
- 점수 튜닝: `lib/scoring.ts`의 가중치 주기적 업데이트
