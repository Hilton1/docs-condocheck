---
sidebar_position: 2
title: Modelo de dados
description: Tabelas do banco do CondoCheck, relacionamentos e regras garantidas pelo banco.
---

# Modelo de dados

O banco é um PostgreSQL gerenciado pelo **Prisma**. O schema completo está em `prisma/schema.prisma`, no repositório da API. Os IDs são UUID, e cada ordem de serviço também tem um **número de protocolo** legível, que começa em #101.

![Diagrama entidade-relacionamento do CondoCheck](/img/der-condocheck.png)

## Tabelas

| Tabela | Conteúdo | Observações |
|---|---|---|
| `usuarios` | Uma linha por pessoa (conta) | `administradora = true` para a equipe da administradora; `clerk_user_id` liga a conta do Clerk |
| `condominios` | Condomínios atendidos | `aprovador_id` aponta a pessoa que aprova propostas, ou `null` |
| `vinculos_condominio` | Perfil da pessoa em cada condomínio | `SINDICO`, `FISCAL` ou `ZELADOR`; um por condomínio |
| `prestadores` | Dados do prestador de serviço | Situação `PENDENTE`/`APROVADO`; média de avaliações desnormalizada |
| `categorias` | Tipos de serviço (Elétrica, Piscina…) | `interna` (só a administradora usa) e `zelador_pode_abrir` |
| `ordens_servico` | As ordens de serviço | `numero` (protocolo), `status`, `urgencia`, `exige_nota_fiscal`, prazo de propostas |
| `propostas` | Propostas dos prestadores | Valor, disponibilidade, tempo de execução e `status` |
| `anexos` | Arquivos ligados à ordem | Só o caminho no storage; a API gera um link temporário |
| `ordem_eventos` | Linha do tempo da ordem | Gravado na mesma transação da mudança; marcos em destaque |
| `avaliacoes` | Nota de 1 a 5 e comentário | No máximo uma por ordem concluída |

## Regras garantidas pelo banco

Algumas regras não dependem só do código, porque o próprio banco as impõe com restrições SQL:

- Só pode existir **uma proposta transferida ou aceita** por ordem (índice único parcial).
- Cada tipo de anexo aceita apenas os formatos permitidos (por exemplo, nota fiscal em JPG, PNG ou PDF).
- A nota da avaliação fica entre 1 e 5.

```sql title="prisma/migrations/20261106120000_init/migration.sql" {2}
CREATE UNIQUE INDEX "propostas_uma_selecionada_idx" ON "propostas" ("ordem_id")
  WHERE "status" IN ('TRANSFERIDA', 'ACEITA');

ALTER TABLE "avaliacoes" ADD CONSTRAINT "avaliacoes_nota_chk" CHECK ("nota" BETWEEN 1 AND 5);
```

:::tip
Ao aprovar uma proposta, a API marca a escolhida como `ACEITA` e **recusa todas as demais de uma vez**, na mesma transação.
:::

## Privacidade (LGPD)

- Toda consulta filtra pelo `condominio_id` dos condomínios em que o usuário atua.
- Antes de ser aprovado, o prestador vê só o **bairro e a cidade** e uma localização arredondada (cerca de 1 km). O endereço completo e o nome do condomínio aparecem só para o prestador escolhido.
- As avaliações mostram nota e comentário, **sem** identificar o condomínio que avaliou.

Para ver como esses dados aparecem nas telas, consulte os [Primeiros passos](../guia-do-usuario/primeiros-passos.md).
