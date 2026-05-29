#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/task-manager-nextjs}"

cd "$APP_DIR"
git pull --ff-only
npm ci
npm run check
docker compose up -d --build
docker image prune -f

echo "Deploy finished: $(date -Is)"
