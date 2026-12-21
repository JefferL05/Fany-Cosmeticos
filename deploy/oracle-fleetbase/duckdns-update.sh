#!/usr/bin/env bash
# Mantém o subdomínio DuckDNS apontado para o IP atual da VM.
# O token fica em ~/.duckdns.env (chmod 600), nunca no repositório:
#   DUCKDNS_DOMAIN=veluna-logistica
#   DUCKDNS_TOKEN=<token da conta>
# Cron sugerido: */5 * * * * bash ~/duckdns-update.sh >/dev/null 2>&1
set -euo pipefail

# shellcheck disable=SC1091
source "$HOME/.duckdns.env"
curl -fsS "https://www.duckdns.org/update?domains=${DUCKDNS_DOMAIN}&token=${DUCKDNS_TOKEN}&ip=" \
  >/dev/null
