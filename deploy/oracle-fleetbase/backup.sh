#!/usr/bin/env bash
# Backup diário do Fleetbase: dump do MySQL + arquivos enviados.
# Cron sugerido: 30 3 * * * bash ~/backup.sh >> ~/backup.log 2>&1
# Rotação local de 7 dias. Evolução: enviar para o Object Storage
# gratuito da Oracle (20 GB) para sobreviver à perda da VM.
set -euo pipefail

FB_DIR="${FLEETBASE_DIR:-$HOME/fleetbase}"
BACKUP_DIR="${BACKUP_DIR:-$HOME/backups}"
STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

cd "$FB_DIR"
# Senha do MySQL lida do override gerado pelo instalador (nunca impressa)
DB_PASSWORD="$(grep -m1 'MYSQL_PASSWORD' docker-compose.override.yml \
  | sed -E 's/.*MYSQL_PASSWORD: *"?([^"]*)"?/\1/')"

docker compose -f docker-compose.yml -f docker-compose.override.yml \
  -f docker-compose.proxy.yml exec -T \
  -e MYSQL_PWD="$DB_PASSWORD" database \
  mysqldump -u fleetbase --single-transaction fleetbase \
  | gzip > "$BACKUP_DIR/fleetbase-db-$STAMP.sql.gz"

if [ -d "$FB_DIR/api/storage/app" ]; then
  tar -czf "$BACKUP_DIR/fleetbase-files-$STAMP.tar.gz" \
    -C "$FB_DIR/api/storage" app
fi

# Rotação: mantém os últimos 7 dias
find "$BACKUP_DIR" -name 'fleetbase-*' -mtime +7 -delete
echo "Backup $STAMP concluído em $BACKUP_DIR"
