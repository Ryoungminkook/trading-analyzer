create table if not exists public.watchlist (
  id bigint generated always as identity primary key,
  symbol text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.daily_candidates (
  id bigint generated always as identity primary key,
  trading_date date not null,
  symbol text not null,
  name text not null,
  price numeric(12, 4) not null,
  day_change_pct numeric(8, 4) not null,
  score_total numeric(6, 2) not null,
  trend_score numeric(6, 2) not null,
  volume_score numeric(6, 2) not null,
  volatility_score numeric(6, 2) not null,
  news_score numeric(6, 2) not null,
  mood_score numeric(6, 2) not null,
  candidate_label text not null,
  risk_label text not null,
  entry_candidate numeric(12, 4) not null,
  stop_loss numeric(12, 4) not null,
  target_candidate numeric(12, 4) not null,
  generated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (trading_date, symbol)
);

create index if not exists idx_daily_candidates_trading_date
  on public.daily_candidates (trading_date desc);
