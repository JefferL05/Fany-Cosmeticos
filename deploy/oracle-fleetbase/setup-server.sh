#!/usr/bin/env bash
# Prepara uma VM Ubuntu 24.04 ARM (Oracle Always Free) para o Fleetbase.
# Idempotente: pode rodar de novo sem quebrar o que já existe.
set -euo pipefail

echo "==> Atualizando o sistema"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get upgrade -y
sudo apt-get install -y ca-certificates curl git gnupg ufw fail2ban \
  unattended-upgrades jq

echo "==> Swap de 4 GB (folga para builds e picos)"
if [ ! -f /swapfile ]; then
  sudo fallocate -l 4G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi

echo "==> Docker (repositório oficial)"
if ! command -v docker >/dev/null 2>&1; then
  sudo install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
    | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  sudo chmod a+r /etc/apt/keyrings/docker.gpg
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
    | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null
  sudo apt-get update -y
  sudo apt-get install -y docker-ce docker-ce-cli containerd.io \
    docker-buildx-plugin docker-compose-plugin
fi
sudo usermod -aG docker "$USER"

echo "==> Rotação de logs do Docker (não encher o disco)"
sudo mkdir -p /etc/docker
if [ ! -f /etc/docker/daemon.json ]; then
  printf '{\n  "log-driver": "json-file",\n  "log-opts": { "max-size": "10m", "max-file": "3" }\n}\n' \
    | sudo tee /etc/docker/daemon.json >/dev/null
  sudo systemctl restart docker
fi

echo "==> Caddy (HTTPS automático com Let's Encrypt)"
if ! command -v caddy >/dev/null 2>&1; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' \
    | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' \
    | sudo tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
  sudo apt-get update -y
  sudo apt-get install -y caddy
fi

echo "==> Firewall local (só SSH, HTTP e HTTPS)"
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable
sudo systemctl enable --now fail2ban unattended-upgrades

echo "==> Clonando o Fleetbase"
if [ ! -d "$HOME/fleetbase/.git" ]; then
  git clone https://github.com/fleetbase/fleetbase.git "$HOME/fleetbase"
fi

echo
echo "Servidor pronto. Próximos passos:"
echo "  1. Saia e entre de novo no SSH (grupo docker) ou rode: newgrp docker"
echo "  2. cd ~/fleetbase && bash scripts/docker-install.sh"
echo "     Host: <subdominio>.duckdns.org | Environment: production"
echo "     Banco: opção 1 (MySQL interno) | Mail: log | Storage: opção 1"
echo "  3. bash apply-proxy-config.sh <subdominio>.duckdns.org"
