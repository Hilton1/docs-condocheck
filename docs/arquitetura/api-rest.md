---
sidebar_position: 3
title: API REST
description: Rotas da API do CondoCheck, perfis exigidos e formato dos erros.
---

# API REST

A API do CondoCheck responde em `/api` e troca dados em **JSON**. Os uploads de arquivos usam `multipart/form-data`. Toda rota, menos a de saúde, exige o token da sessão do Clerk, como mostrado na [Visão geral](./visao-geral.md#autenticação).

## Camadas de acesso

As rotas passam por três portões, nesta ordem:

1. **Pública**: só `GET /api/health`, usada pelo monitoramento.
2. **Sessão do Clerk**: a pessoa está logada, mas pode ainda não ter cadastro (`/me`, autocadastro de prestador e lista de categorias).
3. **Conta ativa + perfil ativo**: todas as demais. O perfil vem no cabeçalho `X-Perfil` e cada rota diz quais perfis aceita.

## Principais rotas

| Método | Rota | Perfis | Para quê |
|---|---|---|---|
| `GET` | `/me` | qualquer conta | Dados da pessoa logada e seus perfis |
| `POST` | `/prestadores/cadastro` | sessão sem cadastro | Autocadastro do prestador |
| `GET` | `/ordens` | internos | Lista as ordens dos condomínios da pessoa |
| `POST` | `/ordens` | internos | Abre uma ordem de serviço |
| `GET` | `/ordens/:id` | todos | Detalhe da ordem (o prestador vê a versão reduzida) |
| `POST` | `/ordens/:id/anexos` | internos | Envia fotos da ordem |
| `POST` | `/ordens/:id/transferir` | ADMIN | Transfere a proposta escolhida para aprovação |
| `POST` | `/ordens/:id/aprovar` | internos | Aprova a proposta transferida |
| `PATCH` | `/ordens/:id/concluir` | PRESTADOR | Conclui o serviço com comprovação e nota fiscal |
| `POST` | `/ordens/:id/avaliacao` | internos | Avalia o prestador (nota de 1 a 5) |
| `GET` | `/mural` | PRESTADOR | Ordens abertas para receber proposta |
| `POST` | `/ordens/:id/propostas` | PRESTADOR | Envia uma proposta (até 5 arquivos) |
| `PATCH` | `/prestadores/:id/aprovar` | ADMIN | Aprova o cadastro de um prestador |

"Internos" são os perfis `ADMIN`, `SINDICO`, `FISCAL` e `ZELADOR`. As rotas de cadastro (`/condominios`, `/pessoas`, `/categorias`) são exclusivas do `ADMIN`.

## Formato dos erros

Todo erro sai no mesmo formato, com um código fixo para o front e uma mensagem pronta para mostrar ao usuário:

```json title="Resposta 403"
{
  "erro": {
    "codigo": "PERFIL_SEM_PERMISSAO",
    "mensagem": "Seu perfil não tem acesso a esta ação."
  }
}
```

| Status | Quando acontece |
|---|---|
| `400` | Dados inválidos (validação do Zod), com o nome do campo na mensagem |
| `401` | Sem sessão do Clerk ou token vencido |
| `403` | Sem cadastro, acesso desativado ou perfil sem permissão |
| `404` | Registro inexistente ou fora dos condomínios da pessoa |
| `409` | Dado duplicado (e-mail, CPF/CNPJ) ou ação que não cabe na situação atual da ordem |
| `503` | Banco ou storage fora do ar momentaneamente |

:::note
Um registro de outro condomínio responde **404**, e não 403. Assim a API não confirma que aquele ID existe (LGPD).
:::

Os campos de cada recurso estão no [Modelo de dados](./modelo-de-dados.md).
