#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "DATABASE_URL belum diset"
  exit 1
fi

mkdir -p backups
filename="backups/kasirku-$(date +%Y%m%d-%H%M%S).sql"
pg_dump "$DATABASE_URL" > "$filename"
echo "Backup tersimpan di $filename"
