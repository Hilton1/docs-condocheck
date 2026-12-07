---
sidebar_position: 1
sidebar_label: Visão geral
title: CondoCheck
description: Visão geral do CondoCheck, plataforma de ordens de serviço e prestadores para administradoras de condomínios.
---

# CondoCheck

O **CondoCheck** é uma plataforma web para uma **administradora de condomínios** organizar a manutenção dos prédios que atende. Ela junta, num só lugar, as **ordens de serviço** (o pedido de manutenção) e um **marketplace de prestadores de serviço** que enviam propostas para atendê-las.

Antes do sistema, o processo era manual: o pedido chegava por um aplicativo, a cotação era feita por fora, por telefone e WhatsApp, e a aprovação dependia de mensagens soltas. O CondoCheck registra cada etapa e deixa o histórico disponível para todos os envolvidos.

## O ciclo de uma ordem de serviço

1. Alguém do condomínio **abre a ordem de serviço** (título, tipo de serviço, local, urgência e fotos).
2. Os prestadores que atendem aquele tipo de serviço veem a ordem no **mural** e enviam **propostas**.
3. A administradora **compara** as propostas lado a lado e **transfere** a melhor para aprovação.
4. O **aprovador** do condomínio aprova ou reprova a proposta.
5. Com a aprovação, o condomínio avisa o prestador pelo **WhatsApp**, com a mensagem já pronta.
6. O prestador executa o serviço e anexa a **nota fiscal**, quando exigida.
7. O gestor **conclui** a ordem anexando o comprovante de pagamento e **avalia** o prestador com nota de 1 a 5.

## Perfis de acesso

| Perfil | Quem é | O que faz |
|---|---|---|
| Administradora | Equipe da administradora | Cadastros, transferência de propostas, visão de todos os condomínios |
| Síndico | Síndico de um condomínio | Abre ordens, compara propostas, conclui e avalia |
| Fiscal | Conselheiro ou fiscal do condomínio | Abre e acompanha ordens do seu condomínio |
| Zelador | Funcionário do condomínio | Abre ordens dos tipos de serviço liberados para ele |
| Prestador de serviço | Empresa ou autônomo | Vê o mural, envia propostas e anexa nota fiscal |

:::info[Uma conta, vários perfis]
O perfil é definido **por condomínio**. A mesma pessoa pode ser fiscal em um condomínio e síndica em outro e trocar o perfil ativo pelo menu "Atuando como".
:::

## Para quem é esta documentação

- **Usuários:** comece pela [Instalação](./guia-do-usuario/instalacao.mdx) e depois veja os [Primeiros passos](./guia-do-usuario/primeiros-passos.md).
- **Desenvolvedores:** comece pela [Visão geral da arquitetura](./arquitetura/visao-geral.md) e consulte o [Modelo de dados](./arquitetura/modelo-de-dados.md).

O sistema está no ar em [chamados-front-sandy.vercel.app](https://chamados-front-sandy.vercel.app).
