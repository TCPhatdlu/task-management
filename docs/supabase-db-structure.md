# Supabase DB Structure

## Table: public.tasks

| Column | Type | Note |
| --- | --- | --- |
| id | uuid | Primary key, default `gen_random_uuid()` |
| user_id | uuid | References `auth.users(id)`, cascade delete |
| title | text | Required, max 160 chars |
| description | text | Optional |
| image_url | text | Optional public URL from Storage |
| status | text | `todo`, `doing`, `done`; default `todo` |
| created_at | timestamptz | Default `now()` |
| updated_at | timestamptz | Auto update by trigger |

## Storage bucket

| Bucket | Public | Purpose |
| --- | --- | --- |
| task-images | true | Task image uploads |

## RLS policies

- Authenticated users can select only their own tasks.
- Authenticated users can insert only rows where `user_id = auth.uid()`.
- Authenticated users can update only their own tasks.
- Authenticated users can delete only their own tasks.
- Authenticated users can upload to `task-images`.
- Public users can view files in `task-images`.
- Task images are stored under `task-images/{user_id}/{file_id}.ext`.
- Realtime is enabled for `public.tasks` through `supabase_realtime`.

## Setup

Open Supabase SQL Editor and run the full content of `supabase-schema.sql`.
