# Fleetbase na Fany Cosméticos — logística e entrega

Integração do [Fleetbase](https://github.com/fleetbase/fleetbase) (módulo
Fleet-Ops) como backend de logística da loja, sem trocar a vitrine nem o
banco atual.

## Por que assim (e não substituir a loja)

A Fany já tem vitrine Next.js, catálogo/pedidos no Supabase, checkout e
pagamento sandbox do Mercado Pago. O que falta é a operação de entrega:
despacho, motorista, rastreamento e prova de entrega. É exatamente o
Fleet-Ops. Substituir a loja inteira pelo módulo Storefront do Fleetbase
jogaria fora o que funciona e exigiria hospedar a plataforma inteira
(API Laravel + console Ember + MySQL/Redis via Docker) antes de vender o
primeiro produto.

Arquitetura da fase 1:

```
Cliente compra na Fany (Next.js + Supabase)
        │  pedido com endereço completo de entrega
        ▼
Mercado Pago confirma pagamento (webhook, sandbox)
        │  payment_status = paid
        ▼
fleetbase-sync-order (Edge Function, interna)
        │  POST /v1/orders  (internal_id = id do pedido Fany)
        ▼
Fleetbase Fleet-Ops ── despacho, motorista (Navigator), rastreamento
        │  webhooks order.created/dispatched/completed/cancelled
        ▼
fleetbase-webhook (Edge Function) ── delivery_status no pedido
        │
        ▼
Cliente vê o status da entrega em "Meus pedidos"
```

Tudo nasce **desligado**: sem os segredos do Fleetbase, a sincronização
responde `not_configured`, nenhum pedido de entrega é criado e a loja segue
funcionando como antes.

## O que mudou no código

- `components/CheckoutModal.tsx` + `lib/shipping.ts`: checkout agora coleta
  telefone e endereço completo (rua, número, complemento, bairro, cidade),
  pré-preenchidos pelo ViaCEP. Antes só a UF era salva — insuficiente para
  despachar qualquer entrega.
- `supabase/migrations/20261218120000_fleetbase_logistics.sql`: colunas de
  endereço/telefone e de entrega (`fleetbase_order_id`,
  `fleetbase_public_id`, `delivery_status`, `fleetbase_synced_at`). Cliente
  lê o próprio status; só as Edge Functions escrevem nele.
- `supabase/functions/_shared/fleetbase.ts`: mapeamento puro pedido →
  payload Fleetbase, mapa de status e verificação HMAC do webhook
  (testado em `tests/fleetbase.test.mjs`).
- `supabase/functions/fleetbase-sync-order`: cria a entrega só após
  pagamento confirmado; idempotente (`internal_id` + checagem de
  `fleetbase_order_id`); recusa pedido sem endereço completo.
- `supabase/functions/fleetbase-webhook`: recebe os eventos do Fleetbase,
  verifica a assinatura e atualiza `delivery_status` sem regredir estados
  finais (retries e eventos fora de ordem são seguros).
- `supabase/functions/mercadopago-webhook`: após `paid`, chama a
  sincronização (inclusive em retry de webhook, se a primeira tentativa
  falhou).
- `components/OrdersPanel.tsx`: cliente vê status da entrega e código de
  rastreio (`fleetbase_public_id`) em "Meus pedidos".

## Como ligar (nesta ordem)

Roteiro operacional completo, com conferências e rollback: [docs/ativacao-fleetbase.md](ativacao-fleetbase.md). Resumo abaixo.

1. **Banco primeiro.** Aplique a migração nova no projeto Supabase
   **antes** de publicar o frontend novo (o checkout passa a gravar as
   colunas novas). Atenção ao histórico de migrações divergente descrito em
   `docs/configuracao-loja.md`: reconcilie antes de qualquer
   `supabase db push` automático.
2. **Conta Fleetbase.** Crie a organização (Fleetbase Cloud ou
   self-hosted), instale o Fleet-Ops e gere uma chave de **teste**
   (`flb_test_...`) em Developers → API Keys. Cadastre motoristas/veículos
   e a configuração de pedido (Order Config) de entrega no console.
3. **Segredos** (nunca no frontend, nunca por chat):

   ```sh
   supabase secrets set FLEETBASE_API_KEY=flb_test_...
   supabase secrets set FLEETBASE_PICKUP_NAME="Fany Cosméticos"
   supabase secrets set FLEETBASE_PICKUP_STREET="Rua ..., número"
   supabase secrets set FLEETBASE_PICKUP_CITY="..."
   supabase secrets set FLEETBASE_PICKUP_UF=MS
   supabase secrets set FLEETBASE_PICKUP_CEP=00000000
   # Self-hosted apenas: origem da API (padrão: https://api.fleetbase.io)
   supabase secrets set FLEETBASE_API_URL=https://api.seudominio.com
   ```

4. **Deploy das funções**:

   ```sh
   supabase functions deploy fleetbase-sync-order mercadopago-webhook
   supabase functions deploy fleetbase-webhook --no-verify-jwt
   ```

5. **Webhook de volta.** Em Fleetbase → Developers → Webhooks, crie o
   endpoint `https://<projeto>.supabase.co/functions/v1/fleetbase-webhook`,
   assine `order.created`, `order.dispatched`, `order.completed` e
   `order.cancelled`, e salve o segredo do webhook como
   `FLEETBASE_WEBHOOK_SECRET` nos segredos do Supabase.
6. **Validação em teste.** Faça uma compra sandbox ponta a ponta e confira:
   pedido pago → entrega criada no Fleetbase (modo teste) →
   `delivery_status` muda ao despachar/concluir no console → cliente vê em
   "Meus pedidos". Confirme também o formato real da assinatura
   `X-Fleetbase-Signature` nessa entrega de teste: o verificador aceita os
   formatos documentados (`sha256=<hex>`, hex puro e `t=...,v1=<hex>`),
   mas a prova é o evento real da sua instância. Só depois troque a chave
   de teste pela live.

## Custos e licença (decisão antes de produção)

- **Fleetbase Cloud**: sem servidor para manter; confira o plano/preço
  vigente na conta antes de assumir custo mensal.
- **Self-hosted**: o repositório clonado roda com Docker Compose
  (API + console + MySQL + Redis, mínimo de 4 GB de RAM para o Docker).
  Isso pede um servidor/VPS sempre ligado — não cabe na hospedagem estática
  atual da loja nem em plano gratuito típico.
- **Licença AGPL-3.0** (com licença comercial opcional): usar e modificar
  para a própria operação é permitido; oferecer uma versão modificada como
  serviço para terceiros pela rede obriga a disponibilizar o código-fonte
  modificado a esses usuários. Para a loja própria isso não bloqueia; para
  revender a plataforma como SaaS fechado, bloqueia sem licença comercial.

## O que a fase 1 não faz

- Não calcula frete pelo Fleetbase: o frete continua pela tabela por UF
  (demonstrativa). Cotação real (Correios/Melhor Envio) segue pendente como
  já estava em `docs/configuracao-loja.md`.
- Não sincroniza catálogo/estoque com Storefront/Pallet do Fleetbase; o
  Supabase continua sendo a fonte de produtos, preços e estoque.
- Não cria entrega para pedidos antigos sem endereço completo, nem antes
  do pagamento confirmado.
- Despacho automático, rotas e app do motorista (Navigator) dependem da
  configuração da organização no Fleetbase (motoristas, veículos, zonas).
