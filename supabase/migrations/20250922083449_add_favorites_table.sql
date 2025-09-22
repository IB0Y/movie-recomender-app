-- Create favorites table
create table if not exists public.favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  movie_id text not null,
  movie_title text,
  movie_poster text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS)
alter table public.favorites enable row level security;

-- Allow users to insert/select/delete only their own favorites
create policy "Users can insert their own favorites"
on public.favorites
for insert
with check (auth.uid() = user_id);

create policy "Users can view their own favorites"
on public.favorites
for select
using (auth.uid() = user_id);

create policy "Users can delete their own favorites"
on public.favorites
for delete
using (auth.uid() = user_id);
