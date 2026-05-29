# Task Management System

Do an Next.js App Router dung Supabase, co Auth, CRUD task, upload anh, RLS, realtime, Docker va checklist deploy VPS bang Nginx + SSL + Cloudflare.

## Checklist theo quy che

- Next.js App Router, Server Components, Client Components, Server Actions.
- TypeScript.
- Supabase Auth, Database, Storage, Realtime.
- RLS cho bang `public.tasks`.
- Tailwind CSS UI.
- Dockerfile + Docker Compose.
- VPS deploy voi Nginx + SSL + Cloudflare/domain.
- AI proof trong `docs/ai-usage-proof.md`.

## Chay local

1. Tao project Supabase, vao SQL Editor chay file `supabase-schema.sql`.
2. Copy `.env.example` thanh `.env.local`, dien:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3. Cai dependency va chay app:

```bash
npm install
npm run env:check
npm run dev
```

Mo `http://localhost:3000`.

## Setup Supabase

Doc chi tiet nam o `docs/supabase-setup.md`.

Nhanh nhat:

1. Tao project Supabase.
2. SQL Editor > chay `supabase-schema.sql`.
3. Copy `.env.example` thanh `.env.local`, dien URL va anon key.
4. Chay `npm run dev`.

Neu dung Supabase CLI:

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
npm run supabase:push
```

## Debug local

Dung VS Code/Cursor:

1. Mo folder `F:\task-manager-nextjs`.
2. Vao tab Run and Debug.
3. Chon `Next.js: debug full stack`.
4. Bam Start Debugging.

Neu muon chay terminal rieng:

```bash
npm run dev:debug
```

Sau do attach bang config `Next.js: attach server`.

## Cau truc chinh

```txt
app/
  login/
  register/
  dashboard/
  actions/
components/
  ui/
  navbar.tsx
  task-form.tsx
  task-card.tsx
  upload-image.tsx
lib/
  supabase/
  utils.ts
```

## Deploy Docker tren VPS

Tren VPS:

```bash
git clone <repo-url> task-manager-nextjs
cd task-manager-nextjs
cp .env.example .env
nano .env
docker compose up -d --build
```

Co script deploy mau:

```bash
APP_DIR=/var/www/task-manager-nextjs bash scripts/deploy-vps.sh
```

Nginx reverse proxy:

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

SSL:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

## Chuan bi Cloudflare domain

1. Tro A record `@` ve IP VPS.
2. Tro CNAME `www` ve `@`.
3. SSL/TLS dat `Full (strict)` sau khi VPS da co SSL hop le.
4. Bat proxy mau cam sau khi da test domain truy cap duoc.
5. Trong Supabase Auth URL Configuration, them production URL va redirect URL: `https://example.com/**`.

## Diem de van dap

- Server Components lay data, Server Actions tao/sua/xoa task.
- Supabase RLS dam bao user chi thao tac du lieu cua minh.
- Storage bucket `task-images` luu anh minh hoa.
- Realtime dung channel `postgres_changes` de refresh dashboard.
- Docker image dung Next standalone de deploy gon tren VPS.
