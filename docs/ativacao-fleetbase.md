# Ativação completa — Fleetbase na Fany Cosméticos

Roteiro na ordem segura. Contexto e arquitetura em
[docs/fleetbase.md](fleetbase.md). Estado em 18/12/2026: código no
[PR #3](https://github.com/JefferL05/Fany-Cosmeticos/pull/3) (CI verde, não
mergeado), integração desligada, loja no ar em
https://fany-cosmeticos.vercel.app.

Regra de ouro: **banco primeiro, frontend depois**. Se a Vercel publica a
`main` automaticamente, mergear o PR antes da migração quebra o checkout
(colunas de endereço ainda não existem no banco).

## Decisão atualizada: Fleetbase grátis na Oracle (18/12/2026)

Jefferson escolheu a rota gratuita: Fleetbase self-hosted numa VM ARM
Always Free da Oracle Cloud (2 OCPUs / 12 GB), com DuckDNS + Caddy para
HTTPS. Roteiro e scripts em `deploy/oracle-fleetbase/`. Nesse caminho,
`FLEETBASE_API_URL=https://api.<subdominio>.duckdns.org` e não há trial
nem mensalidade; os riscos são capacidade gratuita, recolhimento de VM
ociosa e manutenção própria (backup/atualização). A análise Cloud vs
self-hosted abaixo fica como registro e plano B.

## Análise anterior: Fleetbase Cloud primeiro, self-hosted depois

Decidido em 18/12/2026, pelo estágio atual da loja (produtos, preços e
frete ainda demonstrativos, pagamento em sandbox, nenhuma venda real):

1. **Agora: nenhum dos dois pagos.** A integração fica desligada enquanto a
   loja não tiver produtos/preços reais e pagamento de produção. Gastar com
   logística antes de validar venda inverte a ordem.
2. **Validação: Fleetbase Cloud no trial de 7 dias**, iniciado só quando
   migração, segredos e compra sandbox estiverem prontos para testar tudo
   dentro da janela do trial (não queimar o trial antes). Sem servidor,
   sem Docker, sem manutenção — o objetivo aqui é provar o fluxo ponta a
   ponta, não operar infraestrutura.
3. **Produção inicial: Cloud mensal** (referência em dez/2026: US$ 29/mês +
   US$ 5 por motorista e US$ 5 por veículo; 1 motorista + 1 veículo =
   US$ 39/mês, pedidos ilimitados). Só assinar quando houver venda real
   recorrente que pague a conta.
4. **Self-hosted vira o ideal quando** a conta do Cloud passar
   consistentemente do custo de um servidor (VPS com 4 GB+ de RAM para o
   Docker) somado ao tempo de manutenção/backup/atualização — na prática,
   com vários motoristas/veículos ou exigência de controle total dos dados.
   A integração não muda: é só trocar `FLEETBASE_API_URL` e as chaves.

Motivo em uma frase: no estágio atual, o risco do projeto é não vender —
não é custo de servidor; Cloud elimina o trabalho de infraestrutura da
validação, e self-hosted fica como otimização de custo para quando houver
volume que a justifique.

## O que só o Jefferson fornece

- [ ] Endereço de coleta: nome, rua + número, bairro, cidade, UF, CEP, telefone
- [ ] Conta Fleetbase (Cloud ou self-hosted) com Fleet-Ops instalado
- [ ] Chave de API de **teste** (`flb_test_...`) — colada direto nos segredos
      do Supabase, nunca por chat
- [ ] Acesso ao painel do Supabase do projeto `ylcoubtyvfnoqmwkkmcn`
- [ ] Um motorista e um veículo de teste cadastrados no Fleetbase

## Etapa 1 — Conferir o banco remoto (somente leitura)

1. Supabase Dashboard → SQL Editor → cole
   `supabase/tests/fleetbase_activation_check.sql` e rode.
2. Anote o histórico remoto de migrações. Divergência conhecida:
   `store_foundation` registrada como `20260920134922`, arquivo local
   `20260920134549` (ver `docs/configuracao-loja.md`).
3. Confirme que as colunas de entrega ainda **não** existem (só
   `shipping_uf` aparece na consulta 2).

## Etapa 2 — Aplicar a migração nova

Caminho recomendado enquanto o histórico estiver divergente (não usar
`supabase db push` automático):

1. SQL Editor → cole o conteúdo inteiro de
   `supabase/migrations/20261218120000_fleetbase_logistics.sql` → Run.
   A migração é idempotente (`IF NOT EXISTS`): rodar de novo não quebra.
2. Rode de novo o `fleetbase_activation_check.sql`: as 12 colunas devem
   aparecer, e a consulta 3 deve mostrar `authenticated` com INSERT só nas
   colunas de endereço/telefone — nunca nas colunas `fleetbase_*` /
   `delivery_status`.
3. Registre a migração no histórico para o CLI não tentar reaplicar:
   com a CLI do Supabase instalada e logada na sua conta —

   ```sh
   supabase link --project-ref ylcoubtyvfnoqmwkkmcn
   supabase migration repair --status applied 20261218120000
   supabase migration list --linked
   ```

   Aproveite e reconcilie a divergência antiga na mesma sessão:
   confira se o schema remoto bate com o arquivo `store_foundation` local e,
   batendo, renomeie o arquivo local para `20260920134922_...` em commit
   separado. Se não bater, pare e investigue antes de qualquer `db push`.

## Etapa 3 — Conta e organização no Fleetbase

1. Crie a organização (Cloud: console.fleetbase.io; self-hosted: seu
   servidor com Docker) e instale o módulo **Fleet-Ops**.
2. Cadastre: 1 motorista de teste, 1 veículo, e a configuração de pedido
   (Order Config) de entrega com as etapas que a operação vai usar
   (ex.: coletar → a caminho → entregue, com prova de entrega).
3. Developers → API Keys → gere a chave de **teste** (`flb_test_...`),
   com o modo teste ligado no console.
4. Prove a chave antes de ligar a loja (na sua máquina ou aqui, com a
   chave só na variável de ambiente da sessão):

   ```sh
   node scripts/fleetbase-smoke.mjs            # dry-run, não envia nada
   FLEETBASE_API_KEY=flb_test_... \
   FLEETBASE_PICKUP_NAME="Fany Cosméticos" \
   FLEETBASE_PICKUP_STREET="Rua ..., número" \
   FLEETBASE_PICKUP_CITY="..." FLEETBASE_PICKUP_UF=MS \
   FLEETBASE_PICKUP_CEP=00000000 \
   node scripts/fleetbase-smoke.mjs --send     # cria 1 ordem de teste
   ```

   O script recusa chave live. Confira a ordem no console (modo teste) e
   cancele depois.

## Etapa 4 — Segredos e funções no Supabase

Com a CLI logada (segredos colados por você, nunca por chat):

```sh
supabase secrets set FLEETBASE_API_KEY=flb_test_...
supabase secrets set FLEETBASE_PICKUP_NAME="Fany Cosméticos"
supabase secrets set FLEETBASE_PICKUP_STREET="Rua ..., número"
supabase secrets set FLEETBASE_PICKUP_CITY="..."
supabase secrets set FLEETBASE_PICKUP_UF=MS
supabase secrets set FLEETBASE_PICKUP_CEP=00000000
# Somente self-hosted:
# supabase secrets set FLEETBASE_API_URL=https://api.seudominio.com

supabase functions deploy fleetbase-sync-order fleetbase-webhook mercadopago-webhook
```

`supabase/config.toml` já fixa `verify_jwt = false` nos dois webhooks
(Mercado Pago e Fleetbase) e `true` na sincronização interna.

## Etapa 5 — Webhook de volta (status da entrega)

1. Fleetbase → Developers → Webhooks → New:
   - URL: `https://ylcoubtyvfnoqmwkkmcn.supabase.co/functions/v1/fleetbase-webhook`
   - Eventos: `order.created`, `order.dispatched`, `order.completed`,
     `order.cancelled` (modo teste)
2. Copie o segredo do webhook e salve no Supabase:

   ```sh
   supabase secrets set FLEETBASE_WEBHOOK_SECRET=whsec_...
   ```

## Etapa 6 — Merge e publicação do frontend

Só agora, com a migração aplicada:

1. Merge do PR #3 na `main`.
2. Confira o deploy na Vercel e abra a loja: checkout deve pedir telefone
   e endereço completo, com preenchimento pelo CEP.
3. Faça um pedido de teste logado e confira no Supabase (Table Editor →
   `orders`) que endereço/telefone foram gravados e
   `delivery_status = not_created` (ainda sem pagamento).

## Etapa 7 — Validação ponta a ponta (sandbox + teste)

1. Pague o pedido de teste no Mercado Pago sandbox.
2. Confira: `payment_status = paid` → entrega criada no Fleetbase (modo
   teste) → `delivery_status = created` e `fleetbase_public_id` preenchido.
3. No console do Fleetbase: atribua o motorista de teste e despache →
   `delivery_status = dispatched`; conclua a entrega → `delivered`.
4. Confira em "Meus pedidos" na loja: status e código de rastreio visíveis.
5. Se o webhook voltar `401 invalid_signature`, compare o formato real do
   header `X-Fleetbase-Signature` na entrega de teste (Developers →
   Webhook Attempts) com os formatos aceitos em
   `supabase/functions/_shared/fleetbase.ts` e ajuste antes de ir para live.
6. Repita o pagamento (retry de webhook) e confirme que **não** nasce uma
   segunda entrega para o mesmo pedido.

## Etapa 8 — Virar para produção (decisão separada)

- Trocar `flb_test_...` pela chave live e recriar o webhook em modo live
  (novo segredo).
- Produtos, preços, estoque e frete reais (pendências já registradas em
  `docs/configuracao-loja.md`) e Mercado Pago em produção.
- Motoristas/veículos reais e zonas de atendimento no Fleetbase.

## Desligar / rollback

- **Desligar a integração sem mexer no código:** remova os segredos
  `FLEETBASE_*` do Supabase — a sincronização volta a responder
  `not_configured` e nenhuma entrega nova é criada.
- **Frontend:** reverter o merge do PR #3 republica o checkout anterior.
  As colunas novas no banco são inofensivas para o código antigo (ficam
  nulas) e não precisam ser removidas.
