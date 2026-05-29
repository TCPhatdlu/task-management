# Supabase Setup

## 1. Create project

Create a Supabase project, then copy:

- Project URL
- anon public key

Put them into `.env.local` for local dev and `.env` for Docker/VPS.

## 2. Create database schema

Fast path:

1. Open Supabase Dashboard.
2. Go to SQL Editor.
3. Run `supabase-schema.sql`.

CLI path:

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
npm run supabase:push
```

## 3. Auth settings

In Supabase Dashboard > Authentication > URL Configuration:

Local:

```txt
Site URL: http://localhost:3000
Redirect URL: http://localhost:3000/**
```

Production:

```txt
Site URL: https://example.com
Redirect URL: https://example.com/**
```

## 4. Storage

The SQL creates bucket `task-images` and policies:

- logged-in users upload only inside their own user-id folder
- logged-in users update/delete only their own files
- public can read task images

## 5. Realtime

The migration adds `public.tasks` to `supabase_realtime` publication so the dashboard can refresh when rows change.
