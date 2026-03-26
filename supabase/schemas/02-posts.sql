create table posts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  title text not null,
  content text, -- Markdown content
  slug text unique not null,
  image_url text,
  published boolean default false
);