create extension if not exists vector;
create extension if not exists pgcrypto;

create table users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now()
);

create table companies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references users(id),
  name text not null,
  website text,
  industry text not null,
  product_description text not null,
  target_customers text[] not null default '{}',
  positioning text,
  tone_of_voice text,
  preferred_ctas text[] not null default '{}',
  products_to_promote text[] not null default '{}',
  brand_guidelines text,
  approval_status text not null default 'draft',
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table brand_profiles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  banned_phrases text[] not null default '{}',
  banned_claims text[] not null default '{}',
  banned_metaphors text[] not null default '{}',
  banned_intros text[] not null default '{}',
  banned_ctas text[] not null default '{}',
  words_to_avoid text[] not null default '{}',
  preferred_vocabulary text[] not null default '{}',
  competitor_terms_to_avoid text[] not null default '{}',
  compliance_phrases text[] not null default '{}',
  memory_summary text,
  created_at timestamptz not null default now()
);

create table personas (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  role text not null,
  company_type text,
  pains text[] not null default '{}',
  objections text[] not null default '{}',
  buying_criteria text[] not null default '{}'
);

create table competitors (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  url text,
  positioning text,
  content_strengths text[] not null default '{}',
  content_gaps text[] not null default '{}'
);

create table source_materials (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  title text not null,
  source_type text not null,
  url text,
  storage_path text,
  extracted_text text,
  metadata jsonb not null default '{}',
  embedding vector(1536),
  created_at timestamptz not null default now()
);

create table content_strategies (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  strategy_json jsonb not null,
  approval_status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table topic_clusters (
  id uuid primary key default gen_random_uuid(),
  strategy_id uuid not null references content_strategies(id) on delete cascade,
  name text not null,
  pillar_topic text,
  cluster_json jsonb not null default '{}'
);

create table article_briefs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  topic_cluster_id uuid references topic_clusters(id),
  title text not null,
  format text not null,
  funnel_stage text not null,
  search_intent text not null,
  aeo_intent text not null,
  priority_score numeric(4,2) not null default 0,
  difficulty_score numeric(4,2) not null default 0,
  aeo_opportunity_score numeric(4,2) not null default 0,
  buyer_relevance_score numeric(4,2) not null default 0,
  approval_status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table research_packets (
  id uuid primary key default gen_random_uuid(),
  article_brief_id uuid not null references article_briefs(id) on delete cascade,
  packet_json jsonb not null,
  approval_status text not null default 'draft',
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table agent_runs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  article_brief_id uuid references article_briefs(id) on delete cascade,
  agent_name text not null,
  input_json jsonb not null,
  output_json jsonb,
  status text not null default 'queued',
  error text,
  model text,
  prompt_version text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table outlines (
  id uuid primary key default gen_random_uuid(),
  article_brief_id uuid not null references article_briefs(id) on delete cascade,
  selected_angle jsonb not null,
  outline_json jsonb not null,
  approval_status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table drafts (
  id uuid primary key default gen_random_uuid(),
  article_brief_id uuid not null references article_briefs(id) on delete cascade,
  outline_id uuid not null references outlines(id),
  markdown text not null,
  section_metadata jsonb not null default '[]',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table article_memory_records (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  article_brief_id uuid references article_briefs(id) on delete set null,
  title text not null,
  url text,
  status text not null default 'draft',
  topic text not null,
  angle text not null,
  thesis text not null,
  hook text,
  intro_summary text,
  conclusion_summary text,
  cta text,
  main_claims text[] not null default '{}',
  frameworks_used text[] not null default '{}',
  metaphors_used text[] not null default '{}',
  examples_used text[] not null default '{}',
  statistics_used text[] not null default '{}',
  sources_used text[] not null default '{}',
  entities_covered text[] not null default '{}',
  target_persona text,
  funnel_stage text,
  publication_date date,
  embedding_text text not null,
  embedding vector(1536),
  created_at timestamptz not null default now()
);

create table redundancy_reports (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null references drafts(id) on delete cascade,
  report_json jsonb not null,
  redundancy_score numeric(4,2) not null,
  created_at timestamptz not null default now()
);

create table originality_reports (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null references drafts(id) on delete cascade,
  report_json jsonb not null,
  overall_score numeric(4,2) not null,
  created_at timestamptz not null default now()
);

create table aeo_reports (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null references drafts(id) on delete cascade,
  report_json jsonb not null,
  aeo_score numeric(4,2) not null,
  created_at timestamptz not null default now()
);

create table fact_check_reports (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null references drafts(id) on delete cascade,
  report_json jsonb not null,
  confidence_score numeric(4,2) not null,
  approval_gate text not null default 'blocked',
  created_at timestamptz not null default now()
);

create table distribution_assets (
  id uuid primary key default gen_random_uuid(),
  article_brief_id uuid not null references article_briefs(id) on delete cascade,
  channel text not null,
  asset_json jsonb not null,
  created_at timestamptz not null default now()
);

create table performance_metrics (
  id uuid primary key default gen_random_uuid(),
  article_memory_id uuid not null references article_memory_records(id) on delete cascade,
  metric_date date not null,
  rankings jsonb not null default '{}',
  impressions integer,
  clicks integer,
  conversions integer,
  ai_citations jsonb not null default '[]',
  featured_snippets jsonb not null default '[]',
  backlinks integer,
  social_engagement jsonb not null default '{}',
  assisted_pipeline numeric(12,2),
  recommendations jsonb not null default '[]'
);

create index companies_owner_idx on companies(owner_id);
create index article_briefs_company_idx on article_briefs(company_id, approval_status);
create index agent_runs_company_article_idx on agent_runs(company_id, article_brief_id, agent_name, status);
create index article_memory_company_idx on article_memory_records(company_id, status, publication_date desc);
create index source_material_embedding_idx on source_materials using ivfflat (embedding vector_cosine_ops);
create index article_memory_embedding_idx on article_memory_records using ivfflat (embedding vector_cosine_ops);
create index performance_article_date_idx on performance_metrics(article_memory_id, metric_date desc);
