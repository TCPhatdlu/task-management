# AI Usage Proof

File nay dung de nop kem khi can chung minh co su dung AI trong qua trinh lam do an.

## Cong cu

- AI assistant: Codex trong workspace local.
- Ngay tao khung: 2026-05-29.
- Pham vi: tao sườn Next.js App Router, Supabase Auth, CRUD task, upload image, RLS SQL, realtime, Docker, README deploy VPS/Nginx/SSL/Cloudflare.

## Prompt chinh

Nguoi dung yeu cau xay dung do an "Task Management System" voi:

- Next.js App Router
- TypeScript
- Supabase
- Docker
- VPS + Nginx + SSL
- AI usage proof
- Tham khao hai file markdown cu va lam tot hon

## Ket qua AI ho tro

- Tao route `/login`, `/register`, `/dashboard`.
- Tao server actions `app/actions/auth.ts` va `app/actions/task.ts`.
- Tao Supabase client/server helper trong `lib/supabase`.
- Tao UI components, task form, task card, upload image.
- Tao `supabase-schema.sql` gom table, index, trigger, RLS policies va storage policies.
- Tao `Dockerfile`, `docker-compose.yml`, `.env.example`, README deploy.

## Cach giai thich ngan khi van dap

AI duoc dung nhu tro ly lap trinh de sinh khung ban dau, sau do code duoc kiem tra lai bang TypeScript/build va co cau truc ro rang de tiep tuc phat trien.
