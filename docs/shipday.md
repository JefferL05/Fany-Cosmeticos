# Entregas com Shipday grátis (sem cartão)

Escolhido em 18/12/2026: Shipday no plano gratuito permanente — 300
pedidos/mês, até 10 motoristas, app do motorista, rastreamento ao vivo e
prova de entrega com foto/assinatura, sem cartão no cadastro.

O plano grátis **não tem API/webhook** (isso é dos planos pagos), então o
fluxo é semi-manual, com a loja fazendo a parte chata:

```
Cliente paga na Fany → admin exporta CSV dos pedidos pagos
→ upload do CSV no Shipday → motorista entrega pelo app
→ admin cola o link de rastreio na Fany → cliente acompanha em Meus pedidos
```

## Parte do Jefferson (uma vez)

1. Criar a conta gratuita em <https://www.shipday.com> (Start free; sem
   cartão). Se oferecer trial do plano pago, pode aceitar ou pular — ao
   fim ele volta sozinho pro grátis.
2. Configurações da empresa: nome **Fany Cosméticos**, tipo de negócio
   **Delivery Only**, endereço de coleta da loja e telefone.
3. Cadastrar o(s) motorista(s) (nome + telefone). O motorista instala o
   app **Shipday Driver** (Android/iOS) e entra com o telefone cadastrado.
4. Conferir notificações ao cliente (SMS/e-mail) e idioma nas
   configurações.

## Fluxo de cada lote de entregas

1. Na Fany: **Administrar → Entregas (Shipday grátis) → Exportar CSV**.
   Só entram pedidos **pagos**, com endereço completo e ainda sem entrega
   criada.
2. No Shipday: **Orders → upload de planilha/CSV** e enviar o arquivo.
   - Na primeira vez, baixe também o modelo de planilha do próprio
     Shipday e compare os cabeçalhos com os do nosso CSV
     (`lib/shipday.ts`); se algum nome diferir, ajuste lá uma vez.
   - Alternativa para 1 pedido só: botão **Copiar resumo** no admin e
     criar a entrega manualmente no Shipday colando os dados.
3. Atribuir o motorista no Shipday (ou deixar o despacho automático,
   se disponível no plano).
4. Copiar o **link de rastreio** de cada pedido no Shipday e colar no
   admin da Fany, salvando com o status. O cliente vê
   **"Acompanhar entrega ao vivo"** em Meus pedidos.
5. Ao entregar, atualizar o status para **Entregue** no admin (o Shipday
   registra a prova de entrega no app do motorista).

## Banco de dados

Aplicar, nesta ordem, pelo SQL Editor do Supabase (ambas idempotentes):

1. `supabase/migrations/20261218120000_fleetbase_logistics.sql`
   (endereço completo + status de entrega)
2. `supabase/migrations/20261218130000_shipday_delivery.sql`
   (provedor, link de rastreio e permissão de admin para atualizar)

Só depois disso fazer merge do PR e publicar o frontend — o checkout novo
grava colunas que precisam existir antes.

## Limites e evolução

- 300 pedidos/mês no grátis; acima disso, plano pago ou migrar.
- Sem API: status não volta sozinho do Shipday para a loja; o admin
  atualiza em segundos pelo painel.
- A integração Fleetbase continua pronta e desligada no mesmo PR
  (Oracle/PC/Cloud) se um dia o volume pedir automação total sem mensalidade,
  ou o Shipday pago (API a partir do plano Professional) se preferir
  continuar nele.
