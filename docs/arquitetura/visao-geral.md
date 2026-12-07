---
sidebar_position: 1
title: Visão geral da arquitetura
sidebar_label: Visão geral
description: Componentes do CondoCheck, tecnologias escolhidas e fluxo de uma requisição.
---

# Visão geral da arquitetura

O CondoCheck é dividido em dois repositórios: o **front-end** (Next.js), que roda no navegador, e a **API** (Express), que guarda as regras de negócio e fala com o banco de dados. A autenticação e o armazenamento de arquivos usam serviços externos gratuitos.

```mermaid
flowchart LR
  U[Usuário no navegador] --> F[Front-end Next.js<br/>Vercel]
  F -- login --> C[Clerk]
  F -- "Bearer token + X-Perfil" --> A[API REST Express<br/>Render]
  A -- valida sessão --> C
  A --> B[(PostgreSQL<br/>Supabase)]
  A --> S[Supabase Storage<br/>anexos]
  F -. link wa.me .-> W[WhatsApp do prestador]
```

## Componentes

| Componente | Tecnologia | Hospedagem | Responsabilidade |
|---|---|---|---|
| Front-end | Next.js 16, React 19, Tailwind CSS 4 | Vercel | Telas, formulários, escolha do perfil ativo |
| API | Node.js 22, Express 5, TypeScript, Zod | Render (Docker) | Regras de negócio, permissões, escopo por condomínio |
| Banco de dados | PostgreSQL com Prisma 6 | Supabase | Dados de pessoas, condomínios, ordens e propostas |
| Arquivos | Supabase Storage (bucket privado) | Supabase | Fotos, formulários, notas fiscais e comprovantes |
| Autenticação | Clerk | Clerk | E-mail e senha ou Google; a API nunca vê a senha |

## Camadas da API

Cada domínio (ordens, propostas, prestadores, condomínios…) segue o mesmo caminho:

```text title="src/modules/<dominio>/"
routes      → valida a requisição com Zod e aplica exigirPerfil(...)
controller  → trata só o HTTP
service     → regra de negócio e filtro por condomínio
prisma      → acesso ao banco
```

:::info[Regra de ouro]
A regra de negócio e o filtro por condomínio ficam **sempre no service**, nunca no controller. Assim, nenhuma rota esquece de limitar os dados ao condomínio do usuário (exigência da LGPD).
:::

## Situações da ordem de serviço

As mudanças de situação passam por uma única função, a **máquina de estados** (`estado.ts`). Nenhum outro trecho altera o campo `status` diretamente.

```mermaid
stateDiagram-v2
  [*] --> ABERTO
  ABERTO --> AGUARDANDO_APROVACAO: administradora transfere
  AGUARDANDO_APROVACAO --> ABERTO: aprovador reprova
  AGUARDANDO_APROVACAO --> EM_EXECUCAO: aprovador aprova
  ABERTO --> EM_EXECUCAO: administradora aprova direto
  EM_EXECUCAO --> CONCLUIDO: comprovante de pagamento
  ABERTO --> CANCELADO
  AGUARDANDO_APROVACAO --> CANCELADO
  EM_EXECUCAO --> CANCELADO
  CONCLUIDO --> [*]
```

A administradora só aprova direto quando o condomínio **não tem aprovador** definido.

## Autenticação

O front envia em toda requisição o token da sessão do Clerk e o perfil ativo:

```http title="Requisição à API"
GET /api/ordens HTTP/1.1
Authorization: Bearer <token da sessão Clerk>
X-Perfil: SINDICO
```

A API confere se a pessoa realmente tem o perfil informado e devolve só as ordens dos condomínios em que ela atua com aquele perfil. Os dados de cada tabela estão descritos no [Modelo de dados](./modelo-de-dados.md).

## Deploy

Um `git push` na branch `main` dispara o GitHub Actions. Na API, ele roda lint, testes e build, aplica as migrations com `prisma migrate deploy` e só então aciona o deploy no Render. Assim, a versão nova da API nunca sobe antes do banco estar atualizado.
