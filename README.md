# MEJOR Games — Plataforma E-Commerce Full-Stack

Loja digital completa de jogos para PC, serviços e moedas/gift cards (*V-Bucks, Robux, Valorant Points, Riot Points, Diamantes, Minecoins*), desenvolvida com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, **PostgreSQL (Neon)** e **Zod**.

---

## Principais Funcionalidades

### Vitrine & Experiência do Usuário
- **Carrossel de Destaques** automático com pausa no hover, busca em tempo real e filtro por categorias dinâmicas.
- **Página de Detalhes do Produto (`/produtos/[slug]`):** galeria, selo de plataforma, classificação indicativa, regiões disponíveis, produtos relacionados, detalhes técnicos, requisitos de sistema e **avaliações reais de clientes** salvas no banco.
- **Hub de Moedas & Gift Cards (`/moedas` e `/moedas/[game]`):** catálogo dedicado para moedas de jogos online.
- **SEO & Acessibilidade:** metadados OpenGraph/Twitter, `robots.ts`, `sitemap.ts`, páginas institucionais e conformidade LGPD (`/sobre`, `/acessibilidade`, `/formas-de-pagamento`, `/termos`, `/seguranca`, `/suporte`).
- **Responsividade Mobile-First** com menus interativos no cabeçalho (Idioma/Região/Moeda, Carrinho com indicador e Perfil unificado com Carteira).

### Carrinho Resiliente & Checkout em 3 Etapas
- **Carrinho Persistente em PostgreSQL (`/api/cart/*`):**
  - Identificação híbrida via cookie `HttpOnly` (`guest_token`) + `user_id` com **merge automático no login** (`mergeGuestCart`).
  - Cálculos monetários em **centavos inteiros** no servidor e validação de payload com **Zod**.
  - Hook `useCart` com **Optimistic UI** (rollback automático em erro de estoque) e componente `CartDrawer`.
- **Fluxo de Checkout em 3 Etapas:**
  1. **Carrinho (`/carrinho`):** cupons de desconto (`MEJOR10`, `VIP20`) e cálculo de frete por CEP (`POST /api/shipping`) — grátis para itens digitais e opções de transportadoras para itens físicos.
  2. **Dados & Nota Fiscal (`/checkout/dados`):** preenchimento automático via cadastro do usuário + busca de endereço via **ViaCEP**, com máscara e validação matemática de CPF.
  3. **Pagamento (`/pagamento`):** páginas dedicadas para **Pix** (`/pagamento/pix`), **Cartão / Stripe** (`/pagamento/stripe`), **Boleto Bancário** (`/pagamento/boleto`) e **Carteira MEJOR** (`/carteira`).

### Autenticação, Carteira & Segurança
- **Autenticação segura:** hash de senha com `crypto.scrypt` + `timingSafeEqual` e sessão via cookie `HttpOnly` assinado (HMAC-SHA256).
- **Transações Atômicas:** débito de saldo da carteira + criação de pedido dentro de `prisma.$transaction`, prevenindo *race conditions* / gasto duplo.
- **Headers HTTP de Segurança** configurados no `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

### Painel Administrativo Completo (`/admin`)
Acesso protegido no servidor (`requireAdmin()`) com 7 módulos:
1. **Visão Geral (Dashboard):** KPIs (Receita, Pedidos, Ticket Médio, Clientes) e filtros por período.
2. **Produtos & Categorias:** CRUD de jogos e serviços, entrega digital/física, upload/URL de capa 16:9 e categorias dinâmicas.
3. **Moedas de Jogos:** gerenciamento de jogos de moedas e pacotes.
4. **Pedidos:** histórico global de clientes com fluxo de status (`Pendente`, `Pago`, `Entregue`, `Cancelado`, `Reembolsado`).
5. **Clientes & Acessos:** listagem real do banco com promoção/remoção de permissão Admin.
6. **Marketing:** gestão de cupons promocionais.
7. **Configurações Gerais:** dados da loja, meios de pagamento e políticas.

---

## Tecnologias Utilizadas
- **Front-end:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons, React Hot Toast
- **Back-end:** Next.js Route Handlers, Prisma ORM 6, Zod
- **Banco de Dados:** PostgreSQL (Neon)
- **Deploy:** Vercel

---

## Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente (.env baseado em .env.example)
# DATABASE_URL="postgresql://..."
# AUTH_SECRET="sua-chave-secreta"

# 3. Sincronizar schema com o PostgreSQL e gerar o Prisma Client
npx prisma db push
npx prisma generate

# 4. Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.
