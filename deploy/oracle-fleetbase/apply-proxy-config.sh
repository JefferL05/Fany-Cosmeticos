#!/usr/bin/env bash
# Depois do instalador oficial do Fleetbase: troca as URLs com porta
# (https://host:8000 etc.) pelos endereços públicos atrás do Caddy e
# gera o Caddyfile. Uso: bash apply-proxy-config.sh <subdominio>.duckdns.org
set -euo pipefail

DOMAIN="${1:?Uso: apply-proxy-config.sh <subdominio>.duckdns.org}"
FB_DIR="${FLEETBASE_DIR:-$HOME/fleetbase}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$FB_DIR"

echo "==> Ajustando docker-compose.override.yml"
# APP_URL / CONSOLE_HOST sem porta, nos subdomínios públicos
sed -i \
  -e "s|https://${DOMAIN}:8000|https://api.${DOMAIN}|g" \
  -e "s|https://${DOMAIN}:4200|https://${DOMAIN}|g" \
  docker-compose.override.yml

echo "==> Ajustando console/fleetbase.config.json"
cat > console/fleetbase.config.json <<JSON
{
  "API_HOST": "https://api.${DOMAIN}",
  "SOCKETCLUSTER_HOST": "socket.${DOMAIN}",
  "SOCKETCLUSTER_PORT": "443",
  "SOCKETCLUSTER_SECURE": "true"
}
JSON

echo "==> Copiando docker-compose.proxy.yml (portas só em 127.0.0.1)"
cp "$SCRIPT_DIR/docker-compose.proxy.yml" "$FB_DIR/docker-compose.proxy.yml"

echo "==> Gerando Caddyfile"
cat > "$SCRIPT_DIR/Caddyfile" <<CADDY
${DOMAIN} {
	reverse_proxy 127.0.0.1:4200
}

api.${DOMAIN} {
	reverse_proxy 127.0.0.1:8000
}

socket.${DOMAIN} {
	reverse_proxy 127.0.0.1:38000
}
CADDY

echo
echo "Pronto. Agora:"
echo "  cd ~/fleetbase && docker compose -f docker-compose.yml \\"
echo "    -f docker-compose.override.yml -f docker-compose.proxy.yml up -d"
echo "  sudo cp $SCRIPT_DIR/Caddyfile /etc/caddy/Caddyfile"
echo "  sudo systemctl reload caddy"
echo "Console: https://${DOMAIN}  API: https://api.${DOMAIN}"
