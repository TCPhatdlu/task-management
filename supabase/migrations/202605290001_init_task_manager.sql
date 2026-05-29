create extension if not exists "pgcrypto";

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) <= 160),
  description text,
  image_url text,
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_user_id_created_at_idx
on public.tasks (user_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

alter table public.tasks enable row level security;

drop policy if exists "Users can read own tasks" on public.tasks;
create policy "Users can read own tasks"
on public.tasks for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert own tasks" on public.tasks;
create policy "Users can insert own tasks"
on public.tasks for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update own tasks" on public.tasks;
create policy "Users can update own tasks"
on public.tasks for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own tasks" on public.tasks;
create policy "Users can delete own tasks"
on public.tasks for delete
to authenticated
using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('task-images', 'task-images', true)
on conflict (id) do nothing;

drop policy if exists "Users can upload task images" on storage.objects;
create policy "Users can upload task images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'task-images'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can update own task images" on storage.objects;
create policy "Users can update own task images"
on storage.objects for update
to authenticated
using (
  bucket_id = 'task-images'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'task-images'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can delete own task images" on storage.objects;
create policy "Users can delete own task images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'task-images'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Anyone can view task images" on storage.objects;
create policy "Anyone can view task images"
on storage.objects for select
to public
using (bucket_id = 'task-images');

do $$
begin
  alter publication supabase_realtime add table public.tasks;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;
