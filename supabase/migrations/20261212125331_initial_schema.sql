create extension if not exists pgcrypto;
create extension if not exists vector with schema extensions;

create table public.events (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    category text not null check (
        category in (
            '여성혐오',
            '교제폭력',
            '스토킹',
            '디지털성범죄',
            '성폭력',
            '직장내성차별',
            '여성인권',
            '입법/제도',
            '기타'
        )
    ),
    location_city text,
    location_district text,
    incident_date date,
    current_stage text not null check (
        current_stage in (
            '사건발생',
            '수사중',
            '구속/기소',
            '1심판결',
            '항소/상고',
            '형확정',
            '제도개선/입법'
        )
    ),
    first_reported_at timestamptz not null default now(),
    last_updated_at timestamptz not null default now(),
    embedding extensions.vector(1536),
    is_resolved boolean not null default false,
    created_at timestamptz not null default now()
);

create table public.articles (
    id uuid primary key default gen_random_uuid(),
    event_id uuid not null references public.events(id) on delete restrict,
    title text not null,
    press text not null,
    published_at timestamptz,
    url text not null unique check (url ~* '^https?://'),
    ai_summary text not null,
    extracted_stage text not null check (
        extracted_stage in (
            '사건발생',
            '수사중',
            '구속/기소',
            '1심판결',
            '항소/상고',
            '형확정',
            '제도개선/입법'
        )
    ),
    sentence_detail text,
    created_at timestamptz not null default now()
);

create table public.article_contents (
    article_id uuid primary key references public.articles(id) on delete cascade,
    original_content text not null,
    fetched_at timestamptz not null default now()
);

create table public.legislation_links (
    id uuid primary key default gen_random_uuid(),
    event_id uuid not null references public.events(id) on delete cascade,
    bill_name text not null,
    status text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index events_category_idx on public.events (category);
create index events_location_idx on public.events (location_city, location_district);
create index events_last_updated_at_idx on public.events (last_updated_at desc);
create index events_unresolved_last_updated_at_idx
    on public.events (last_updated_at)
    where is_resolved = false;
create index articles_event_published_at_idx
    on public.articles (event_id, published_at desc);
create index legislation_links_event_id_idx on public.legislation_links (event_id);

-- Only vector embeddings with the configured 1536 dimensions can be indexed.
create index events_embedding_cosine_idx
    on public.events
    using hnsw (embedding extensions.vector_cosine_ops);

alter table public.events enable row level security;
alter table public.articles enable row level security;
alter table public.article_contents enable row level security;
alter table public.legislation_links enable row level security;

create policy "Public can read events"
    on public.events for select
    to anon, authenticated
    using (true);

create policy "Public can read article metadata"
    on public.articles for select
    to anon, authenticated
    using (true);

create policy "Public can read legislation links"
    on public.legislation_links for select
    to anon, authenticated
    using (true);

grant select on public.events, public.articles, public.legislation_links
    to anon, authenticated;
revoke all on public.article_contents from anon, authenticated;
grant all on public.events, public.articles, public.article_contents, public.legislation_links
    to service_role;
