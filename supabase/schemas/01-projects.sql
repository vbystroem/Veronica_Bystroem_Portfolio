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