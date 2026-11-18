#!/bin/sh
set -e
PB="/pb/pocketbase --dir=/pb/pb_data --migrationsDir=/pb/pb_migrations"

# Aplica as migrações (cria coleções e conteúdo inicial na primeira vez)
$PB migrate up

# Cria/atualiza o login do painel a partir do .env
if [ -n "$PB_ADMIN_EMAIL" ] && [ -n "$PB_ADMIN_PASSWORD" ]; then
  $PB superuser upsert "$PB_ADMIN_EMAIL" "$PB_ADMIN_PASSWORD"
fi

exec $PB serve --http=0.0.0.0:8090 --automigrate=false
