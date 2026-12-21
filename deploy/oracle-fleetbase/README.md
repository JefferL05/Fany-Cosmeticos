# Fleetbase grátis na Oracle Cloud (Always Free)

Plano escolhido em 18/12/2026: rodar o Fleetbase self-hosted numa VM ARM
gratuita da Oracle, em vez de pagar o Fleetbase Cloud. Custo mensal alvo:
**R$ 0**. Este documento é o roteiro completo; os scripts ao lado fazem a
parte do servidor.

## O que roda onde

| Peça | Onde | Custo |
| --- | --- | --- |
| Loja Veluna (Next.js) | Vercel | grátis (atual) |
| Pedidos/pagamento | Supabase + Mercado Pago | grátis (atual) |
| Fleetbase (API, console, socket, MySQL, Redis) | VM Oracle Always Free | R$ 0 |
| Domínio | subdomínio DuckDNS | R$ 0 |
| HTTPS | Caddy + Let's Encrypt automático | R$ 0 |

Endereços finais (exemplo com `veluna-logistica`):

- Console: `https://veluna-logistica.duckdns.org`
- API: `https://api.veluna-logistica.duckdns.org` → é o `FLEETBASE_API_URL` da loja
- Socket: `wss://socket.veluna-logistica.duckdns.org`

Os nomes `api.` e `socket.` abaixo do subdomínio resolvem para o mesmo IP
automaticamente no DuckDNS; só um subdomínio precisa ser criado.

## Parte 1 — Só o Jefferson pode fazer (conta e VM)

### 1.1 Criar a conta Oracle Cloud

1. Acesse <https://signup.oraclecloud.com> e cadastre com dados reais
   (nome, endereço igual ao do cartão, CPF no formato `000000000-00`).
2. **Home Region: Brazil East (São Paulo) — `sa-saopaulo-1`.** Essa escolha
   é **permanente** e os recursos gratuitos só existem nela. Se São Paulo
   não aparecer na lista, pare e avise antes de escolher outra.
3. Cartão: crédito (ou débito que funcione como crédito, sem senha).
   Cartão virtual/pré-pago costuma ser recusado. A Oracle faz uma retenção
   temporária pequena de verificação, estornada automaticamente; sem
   upgrade para pago, nada é cobrado.
4. Ative MFA (autenticação em duas etapas) ao entrar no console.
5. **Não** clique em "Upgrade" para Pay As You Go por enquanto. O crédito
   de trial de US$ 300/30 dias pode ser ignorado — tudo aqui usa só
   recursos Always Free, que não expiram.

### 1.2 Criar a VM gratuita

No console: **Compute → Instances → Create instance**.

- Nome: `fleetbase-veluna`
- Imagem: **Canonical Ubuntu 24.04** (a versão ARM/aarch64)
- Shape: **VM.Standard.A1.Flex** com **2 OCPUs e 12 GB de memória**
  (é exatamente o teto Always Free atual; não passar disso)
- Boot volume: 100 GB (dentro dos 200 GB gratuitos totais)
- Rede: VCN padrão criada pelo assistente, com IP público atribuído
- Chave SSH: escolha **"Paste public keys"** e cole a chave pública do Neo
  (está na mensagem do chat; é pública, pode colar sem medo). Assim o Neo
  acessa o servidor sem você precisar mandar senha ou chave privada.

Se aparecer **"Out of host capacity"**: é falta temporária de máquina ARM
gratuita na região. Tente de novo em outro horário/dia ou outro
Availability Domain. Não crie shape pago para contornar.

### 1.3 Abrir só as portas certas

Na VCN da VM (**Networking → Virtual cloud networks → sua VCN → Security
Lists → Default**), regras de entrada (ingress) permitidas:

| Porta | Origem | Para quê |
| --- | --- | --- |
| 22 | 0.0.0.0/0 | SSH |
| 80 | 0.0.0.0/0 | HTTP (Caddy redireciona e valida certificado) |
| 443 | 0.0.0.0/0 | HTTPS |

Nenhuma outra porta. As portas internas do Fleetbase (4200, 8000, 38000,
3306) **não** vão para a internet: o Caddy é a única porta de entrada e os
containers escutam só em `127.0.0.1` (ver `docker-compose.proxy.yml`).

### 1.4 Criar o subdomínio DuckDNS

1. Acesse <https://www.duckdns.org>, entre com Google ou GitHub.
2. Crie um subdomínio, ex.: `veluna-logistica` (se estiver ocupado, tente
   `velunacosmeticos-logistica`).
3. Aponte o IP dele para o IP público da VM.
4. Guarde o **token** da conta: ele vai direto no servidor, nunca no chat
   nem no repositório.

### 1.5 Me passar

- IP público da VM
- Subdomínio DuckDNS criado
- Endereço de coleta da loja (nome, rua + número, bairro, cidade, UF, CEP,
  telefone) — continua pendente para configurar a coleta das entregas

## Parte 2 — Instalação no servidor (Neo executa via SSH)

```bash
# 1. Preparar o servidor (Docker, firewall, swap, clone do Fleetbase)
bash setup-server.sh

# 2. Instalar o Fleetbase com o instalador oficial (interativo)
cd ~/fleetbase && bash scripts/docker-install.sh
#    Host: <subdominio>.duckdns.org | Environment: production
#    Banco: opção 1 (MySQL interno) | Mail: log (por enquanto)
#    Storage: opção 1 (local)

# 3. Ajustar URLs para os endereços HTTPS públicos e fechar as portas
bash apply-proxy-config.sh <subdominio>.duckdns.org
cd ~/fleetbase && docker compose \
  -f docker-compose.yml -f docker-compose.override.yml \
  -f docker-compose.proxy.yml up -d

# 4. Caddy (HTTPS automático) com o Caddyfile gerado no passo 3
sudo cp Caddyfile /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Depois: abrir o console, criar a conta admin e a organização, instalar o
Fleet-Ops pelo registro de extensões, gerar a chave de API e seguir o
roteiro de ativação da loja (`docs/ativacao-fleetbase.md`), com
`FLEETBASE_API_URL=https://api.<subdominio>.duckdns.org`.

## Parte 3 — Operação (grátis, mas é nossa)

- **Backup diário** (`backup.sh` no cron): dump do MySQL + arquivos,
  rotação de 7 dias no disco da VM. Evolução: enviar para o Object
  Storage gratuito da Oracle (20 GB) — sem backup fora da VM, se a Oracle
  recolher a máquina, perde-se tudo.
- **Atualização do Fleetbase**: mensal, com backup antes
  (`git pull` + `docker compose pull` + `up -d` com os três arquivos).
- **DuckDNS**: `duckdns-update.sh` no cron a cada 5 min mantém o
  subdomínio apontado se o IP mudar.
- **Servidor ocioso**: a Oracle pode recolher VM Always Free com uso
  abaixo de 20% por 7 dias seguidos. O Fleetbase rodando (filas, socket,
  scheduler) tende a manter uso acima disso, mas não é garantia — é o
  principal risco do plano gratuito, mitigado pelo backup externo.
- **Cobrança**: criar alerta de orçamento de US$ 1 no console
  (Billing → Budgets) para qualquer cobrança inesperada aparecer na hora.
  Não criar recursos fora do Always Free (shape maior, volume além de
  200 GB, load balancer pago etc.).

## Limites honestos deste plano

- Sem SLA: se a VM cair, as entregas param até subir de novo (a loja
  continua vendendo; a sincronização tenta de novo e marca `failed`).
- Mapas/rotas usam OSRM público por padrão; geocodificação fina pode
  pedir chave própria depois.
- E-mail do Fleetbase começa em modo `log` (não envia); reset de senha e
  notificações pedem SMTP/Resend configurados numa etapa seguinte.
- Se o volume crescer a ponto de 2 OCPUs/12 GB não darem conta, as saídas
  são: Fleetbase Cloud pago ou VPS paga — a integração da loja não muda,
  só a URL e as chaves.
