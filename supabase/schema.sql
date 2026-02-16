-- ============================================================================
-- 지갑 (Jibgap) - 한국 부동산 MVP PostgreSQL 스키마
-- Korean Real Estate MVP PostgreSQL Schema
-- ============================================================================
--
-- Supabase 실행 방법 (How to run on Supabase):
-- 1. Supabase 프로젝트 생성 (Create a new Supabase project)
-- 2. SQL Editor 열기 (Open SQL Editor)
-- 3. 이 파일의 전체 내용 복사 (Copy entire contents of this file)
-- 4. SQL Editor에 붙여넣기 (Paste into SQL Editor)
-- 5. "Run" 클릭 (Click "Run")
-- 6. 모든 테이블과 인덱스가 생성될 때까지 대기 (Wait for all tables and indexes to be created)
--
-- 주의: PostGIS 확장은 Supabase에서 기본 제공됨
-- Note: PostGIS extension is provided by default on Supabase
--
-- ============================================================================

-- 확장 활성화 (Enable extensions)
create extension if not exists pgcrypto;
create extension if not exists postgis;

-- =========================================================================
-- 핵심: 아파트 단지 마스터 데이터 (Core: K-APT Complex Master Data)
-- =========================================================================
-- 한국 아파트 단지의 기본 정보를 저장하는 테이블
-- Table storing basic information about Korean apartment complexes
create table public.complexes (
  id uuid primary key default gen_random_uuid(),
  kapt_code text not null unique,
  name_ko text not null,
  name_ko_aliases text[] not null default '{}',
  sido_ko text not null default '서울특별시',
  sigungu_ko text not null default '강남구',
  eupmyeondong_ko text,
  bjd_code text,
  bjd_name_ko text,
  jibun_main int,
  jibun_sub int,
  address_jibun text,
  address_road text,
  build_year int,
  approval_date date,
  total_households int,
  building_count int,
  floor_max int,
  parking_total int,
  heating_type text,
  constructor text,
  lat double precision,
  lng double precision,
  geom geography(Point, 4326),
  slug text not null,
  is_published boolean not null default false,
  published_at timestamptz,
  source_kapt jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 지리적 검색 인덱스 (Geographic search index)
create index complexes_geom_gist on public.complexes using gist (geom);
-- 지역별 검색 인덱스 (Regional search index)
create index complexes_sigungu_bjd on public.complexes (sigungu_ko, bjd_code);
-- 발행된 단지 검색 인덱스 (Published complex search index)
create index complexes_published on public.complexes (is_published, published_at desc);
-- URL 슬러그 인덱스 (URL slug index)
create index complexes_slug on public.complexes (slug);

-- 전문 검색 (Full-text search)
-- 단지명, 법정동, 도로명 주소로 검색 가능
-- Searchable by complex name, legal district, and road address
alter table public.complexes
  add column search_tsv tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(name_ko,'')), 'A') ||
    setweight(to_tsvector('simple', coalesce(bjd_name_ko,'')), 'B') ||
    setweight(to_tsvector('simple', coalesce(address_road,'')), 'C')
  ) stored;
create index complexes_search_tsv_gin on public.complexes using gin (search_tsv);

-- =========================================================================
-- 거래 데이터 (Transaction Data)
-- =========================================================================
-- 부동산 거래 기록 (Real estate transaction records)
-- 국토교통부 실거래가 데이터 기반 (Based on MOLIT real transaction price data)
create table public.transactions (
  id bigserial primary key,
  complex_id uuid not null references public.complexes(id) on delete cascade,
  deal_date date not null,
  price_krw bigint not null check (price_krw > 0),
  area_m2 numeric(6,2) not null check (area_m2 > 0),
  floor int,
  build_year int,
  source text not null default 'molit',
  source_payload jsonb not null default '{}'::jsonb,
  source_dedupe_key text not null,
  created_at timestamptz not null default now()
);

-- 중복 제거 인덱스 (Deduplication index)
create unique index transactions_dedupe_unique on public.transactions (source, source_dedupe_key);
-- 단지별 거래 조회 인덱스 (Complex transaction lookup index)
create index transactions_complex_date on public.transactions (complex_id, deal_date desc);
-- 면적별 거래 조회 인덱스 (Area-based transaction lookup index)
create index transactions_complex_area on public.transactions (complex_id, area_m2);
-- 거래일자 범위 검색 인덱스 (Date range search index - BRIN for efficiency)
create index transactions_deal_date_brin on public.transactions using brin (deal_date);

-- =========================================================================
-- 지하철역 (Subway Stations)
-- =========================================================================
-- 서울 및 주요 도시의 지하철역 정보
-- Subway station information for Seoul and major cities
create table public.subway_stations (
  id uuid primary key default gen_random_uuid(),
  station_code text unique,
  name_ko text not null,
  line_ko text,
  lat double precision,
  lng double precision,
  geom geography(Point, 4326),
  created_at timestamptz not null default now()
);
-- 지하철역 지리적 검색 인덱스 (Subway station geographic search index)
create index subway_geom_gist on public.subway_stations using gist (geom);

-- =========================================================================
-- 학교 (Schools)
-- =========================================================================
-- 초등학교, 중학교, 고등학교 정보
-- Elementary, middle, and high school information
create table public.schools (
  id uuid primary key default gen_random_uuid(),
  school_code text unique,
  name_ko text not null,
  school_type text not null check (school_type in ('elementary','middle','high')),
  address text,
  lat double precision,
  lng double precision,
  geom geography(Point, 4326),
  signals jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
-- 학교 지리적 검색 인덱스 (School geographic search index)
create index schools_geom_gist on public.schools using gist (geom);

-- =========================================================================
-- 사전 계산된 근처 시설 (Precomputed Proximity)
-- =========================================================================
-- 단지별 근처 지하철역 (Nearby subway stations per complex)
-- 거리 계산은 배치 작업으로 사전 계산됨 (Distance calculated by batch job)
create table public.complex_nearby_subway (
  complex_id uuid not null references public.complexes(id) on delete cascade,
  station_id uuid not null references public.subway_stations(id) on delete cascade,
  distance_m int not null check (distance_m >= 0),
  rank smallint not null check (rank >= 1),
  primary key (complex_id, station_id)
);
-- 근처 지하철역 조회 인덱스 (Nearby subway lookup index)
create index complex_nearby_subway_lookup on public.complex_nearby_subway (complex_id, rank, distance_m);

-- 단지별 근처 학교 (Nearby schools per complex)
-- 거리 계산은 배치 작업으로 사전 계산됨 (Distance calculated by batch job)
create table public.complex_nearby_schools (
  complex_id uuid not null references public.complexes(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  distance_m int not null check (distance_m >= 0),
  rank smallint not null check (rank >= 1),
  primary key (complex_id, school_id)
);
-- 근처 학교 조회 인덱스 (Nearby schools lookup index)
create index complex_nearby_schools_lookup on public.complex_nearby_schools (complex_id, rank, distance_m);

-- =========================================================================
-- 파생 지표 (Derived Metrics)
-- =========================================================================
-- 단지별 계산된 지표 (가격 모멘텀, 학교 점수, 전세 안정성 등)
-- Calculated metrics per complex (price momentum, school score, jeonse safety, etc.)
create table public.complex_metrics (
  complex_id uuid primary key references public.complexes(id) on delete cascade,
  calculated_at timestamptz not null default now(),
  metrics_version text not null default 'v0',
  jeonse_safety_index numeric(5,2) check (jeonse_safety_index >= 0 and jeonse_safety_index <= 100),
  school_score numeric(5,2) check (school_score >= 0 and school_score <= 100),
  price_momentum_3m numeric(8,4),
  price_momentum_12m numeric(8,4),
  tx_count_3m int,
  tx_count_12m int,
  volatility_12m numeric(10,6),
  explain jsonb not null default '{}'::jsonb
);

-- =========================================================================
-- SEO 콘텐츠 블록 (SEO Content Blocks)
-- =========================================================================
-- 단지별 생성된 마크다운 콘텐츠 (Generated markdown content per complex)
-- 개요, 가격 인사이트, 교통, 학교, 위험 요소 등
-- Overview, price insights, transit, schools, risk factors, etc.
create table public.complex_content (
  complex_id uuid primary key references public.complexes(id) on delete cascade,
  updated_at timestamptz not null default now(),
  word_count int not null default 0,
  overview_md text not null default '',
  price_insights_md text not null default '',
  transit_insights_md text not null default '',
  school_insights_md text not null default '',
  risk_insights_md text not null default '',
  generation_meta jsonb not null default '{}'::jsonb
);

-- =========================================================================
-- 중개인 (Agents)
-- =========================================================================
-- 부동산 중개인 프로필 및 구독 정보
-- Real estate agent profiles and subscription information
create table public.agents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  name text not null,
  office_name text not null,
  license_number text unique,
  phone text,
  email text,
  profile_slug text not null,
  bio_md text not null default '',
  service_area jsonb not null default '{}'::jsonb,
  max_leads_per_day int not null default 10,
  status text not null default 'active' check (status in ('active','paused','disabled')),
  subscription_plan text not null default 'free' check (subscription_plan in ('free','pro')),
  subscription_status text not null default 'inactive' check (subscription_status in ('inactive','active','past_due','canceled')),
  subscription_ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- 중개인 상태 조회 인덱스 (Agent status lookup index)
create index agents_status on public.agents (status, subscription_status);

-- =========================================================================
-- 리드 (Leads)
-- =========================================================================
-- 고객 문의 및 상담 요청 (Customer inquiries and consultation requests)
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  requester_name text,
  phone text,
  preferred_contact_method text not null default 'phone' check (preferred_contact_method in ('phone','kakao','email')),
  intent text not null check (intent in ('complex_inquiry','compare_request','buying_consult')),
  status text not null default 'new' check (status in ('new','matched','in_progress','closed','spam')),
  complex_id uuid references public.complexes(id) on delete set null,
  compare_complex_ids uuid[],
  budget_min_krw bigint,
  budget_max_krw bigint,
  timeframe text,
  message text,
  consent_privacy boolean not null default false,
  consent_marketing boolean not null default false,
  utm jsonb not null default '{}'::jsonb,
  ip inet,
  user_agent text,
  lead_token text not null unique
);
-- 리드 상태 조회 인덱스 (Lead status lookup index)
create index leads_status on public.leads (status, created_at desc);
-- 단지별 리드 조회 인덱스 (Complex-based lead lookup index)
create index leads_complex on public.leads (complex_id, created_at desc);

-- =========================================================================
-- 리드 배정 (Lead Assignments)
-- =========================================================================
-- 리드를 중개인에게 배정하는 기록 (Record of assigning leads to agents)
create table public.lead_assignments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  agent_id uuid not null references public.agents(id) on delete cascade,
  match_score numeric(6,2) not null default 0,
  match_reason jsonb not null default '{}'::jsonb,
  status text not null default 'offered' check (status in ('offered','accepted','declined','expired','revoked')),
  assigned_at timestamptz not null default now(),
  expires_at timestamptz not null,
  responded_at timestamptz
);
-- 리드-중개인 중복 방지 인덱스 (Prevent duplicate lead-agent assignments)
create unique index lead_assignments_unique on public.lead_assignments (lead_id, agent_id);
-- 중개인 큐 조회 인덱스 (Agent queue lookup index)
create index lead_assignments_agent_queue on public.lead_assignments (agent_id, status, assigned_at desc);

-- =========================================================================
-- 소스 매핑 (Source Mapping)
-- =========================================================================
-- MOLIT 데이터와 K-APT 단지 매칭 기록
-- Record of matching MOLIT data with K-APT complexes
create table public.complex_source_mappings (
  id uuid primary key default gen_random_uuid(),
  complex_id uuid not null references public.complexes(id) on delete cascade,
  source text not null default 'molit',
  bjd_code text,
  apt_name_raw text,
  jibun_raw text,
  confidence numeric(4,3) not null default 0,
  is_manual_override boolean not null default false,
  created_at timestamptz not null default now(),
  unique (source, bjd_code, apt_name_raw, jibun_raw)
);

-- =========================================================================
-- 물리화된 뷰: 월별 가격 통계 (Materialized View: Monthly Price Statistics)
-- =========================================================================
-- 단지별, 월별, 면적대별 가격 통계 (Price statistics by complex, month, and area band)
-- 배치 작업으로 정기적으로 갱신됨 (Refreshed regularly by batch job)
create materialized view public.mv_complex_monthly_prices as
select
  t.complex_id,
  date_trunc('month', t.deal_date)::date as month,
  case
    when t.area_m2 < 60 then 'lt60'
    when t.area_m2 < 85 then '60to85'
    else 'ge85'
  end as area_band,
  count(*) as tx_count,
  percentile_cont(0.5) within group (order by t.price_krw) as median_price_krw,
  percentile_cont(0.25) within group (order by t.price_krw) as p25_price_krw,
  percentile_cont(0.75) within group (order by t.price_krw) as p75_price_krw
from public.transactions t
group by 1,2,3;

-- 물리화된 뷰 인덱스 (Materialized view index)
create unique index mv_complex_monthly_prices_unique
  on public.mv_complex_monthly_prices (complex_id, month, area_band);

-- =========================================================================
-- 행 수준 보안 (Row Level Security - RLS)
-- =========================================================================
-- 모든 테이블에 RLS 활성화 (Enable RLS on all tables)
alter table public.complexes enable row level security;
alter table public.transactions enable row level security;
alter table public.complex_metrics enable row level security;
alter table public.complex_content enable row level security;
alter table public.agents enable row level security;
alter table public.leads enable row level security;
alter table public.lead_assignments enable row level security;

-- 공개 데이터 읽기 정책 (Public read policies for published data)
-- 발행된 단지만 공개 조회 가능 (Only published complexes are publicly readable)
create policy complexes_public_read on public.complexes for select using (is_published = true);

-- 발행된 단지의 거래 데이터만 공개 조회 가능 (Only transactions for published complexes are publicly readable)
create policy transactions_public_read on public.transactions for select
  using (exists (select 1 from public.complexes c where c.id = complex_id and c.is_published = true));

-- 발행된 단지의 지표만 공개 조회 가능 (Only metrics for published complexes are publicly readable)
create policy complex_metrics_public_read on public.complex_metrics for select
  using (exists (select 1 from public.complexes c where c.id = complex_id and c.is_published = true));

-- 발행된 단지의 콘텐츠만 공개 조회 가능 (Only content for published complexes is publicly readable)
create policy complex_content_public_read on public.complex_content for select
  using (exists (select 1 from public.complexes c where c.id = complex_id and c.is_published = true));

-- 중개인 자기 관리 정책 (Agent self-management policies)
-- 중개인은 자신의 프로필만 조회 및 수정 가능 (Agents can only view and update their own profile)
create policy agents_self_read on public.agents for select using (user_id = auth.uid());
create policy agents_self_update on public.agents for update using (user_id = auth.uid());

-- 리드 익명 삽입 정책 (Lead anonymous insert policy)
-- 개인정보 동의한 경우만 리드 생성 가능 (Leads can only be created with privacy consent)
create policy leads_anon_insert on public.leads for insert to anon with check (consent_privacy = true);

-- 중개인 리드 배정 조회 정책 (Agent lead assignment read policy)
-- 중개인은 자신에게 배정된 리드 배정만 조회 가능 (Agents can only view their own lead assignments)
create policy lead_assignments_agent_read on public.lead_assignments for select
  using (exists (select 1 from public.agents a where a.id = agent_id and a.user_id = auth.uid()));

-- 중개인 리드 조회 정책 (Agent lead read policy)
-- 중개인은 자신이 수락한 리드만 조회 가능 (Agents can only view leads they've accepted)
create policy leads_agent_read_if_accepted on public.leads for select
  using (exists (
    select 1 from public.lead_assignments la join public.agents a on a.id = la.agent_id
    where la.lead_id = leads.id and la.status = 'accepted' and a.user_id = auth.uid()
  ));

-- ============================================================================
-- 스키마 생성 완료 (Schema creation complete)
-- ============================================================================
-- 모든 테이블, 인덱스, 정책이 성공적으로 생성되었습니다.
-- All tables, indexes, and policies have been successfully created.
