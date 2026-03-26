create table projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  title text not null,
  description text,
  github_url text,
  live_url text,
  image_url text,
  slug text unique not null
);

create table posts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  title text not null,
  content text, -- Markdown content
  slug text unique not null,
  published boolean default false
);