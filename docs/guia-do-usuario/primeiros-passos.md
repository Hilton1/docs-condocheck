---
sidebar_position: 2
title: Primeiros passos
description: Como entrar no CondoCheck, abrir uma ordem de serviço e acompanhar as propostas.
---

# Primeiros passos

Este guia mostra o caminho mais comum dentro do sistema: abrir uma ordem de serviço e levá-la até a conclusão.

## 1. Entrar no sistema

Acesse a tela **Entrar** e use e-mail e senha ou o botão **Continuar com Google**.

- Pessoas do condomínio (síndico, fiscal, zelador) são **cadastradas pela administradora**. No primeiro acesso, basta criar a conta com o **mesmo e-mail** cadastrado: o sistema liga a conta ao cadastro automaticamente.
- **Prestadores de serviço** podem se cadastrar sozinhos em **Criar conta**. O cadastro fica em análise até a administradora aprovar.

:::warning[Nota fiscal]
A administradora só aprova prestadores que **emitem nota fiscal**. Informe isso corretamente no cadastro.
:::

## 2. Abrir uma ordem de serviço

1. Clique em **Nova ordem de serviço** (no celular, o botão **+** na barra inferior).
2. Escolha um ou mais **tipos de serviço** (Elétrica, Hidráulica, Piscina…).
3. Informe título, local, descrição e **urgência**.
4. No segundo passo, anexe **fotos** (opcional, mas ajuda muito o prestador) e, se precisar, um **formulário** para o prestador preencher.

Uma ordem **normal** recebe propostas por 48 horas. Uma ordem **urgente** fica em destaque no topo das listas e tem prazo curto, escolhido na abertura (de 1 a 8 horas).

## 3. Acompanhar as propostas

Na tela da ordem de serviço, a seção **Propostas** mostra quantas já chegaram. O sistema avisa quando há **menos de 3 propostas**, mas não impede seguir em frente.

Em **Comparar propostas**, cada prestador aparece em um cartão com valor, disponibilidade, tempo de execução e nota. Os selos **Melhor custo**, **Mais rápido** e **Melhor nota** ajudam na escolha.

## 4. Aprovar, executar e concluir

```mermaid
flowchart LR
  AB[ABERTO] -->|administradora transfere| AG[AGUARDANDO_APROVACAO]
  AG -->|aprovador reprova| AB
  AG -->|aprovador aprova| EX[EM_EXECUCAO]
  AB -->|administradora aprova direto| EX
  EX -->|comprovante de pagamento| CO[CONCLUIDO]
  AB -->|cancelar| CA[CANCELADO]
  AG -->|cancelar| CA
  EX -->|cancelar| CA
```

A administradora só aprova direto quando o condomínio **não tem aprovador** definido.

| Situação | O que acontece | Quem age |
|---|---|---|
| Aberta | Recebe propostas | Prestadores |
| Aguardando aprovação | A administradora transferiu uma proposta | Aprovador do condomínio |
| Em execução | Proposta aprovada; as demais foram recusadas | Prestador executa e anexa a nota fiscal |
| Concluída | Gestor anexou o comprovante de pagamento | Gestor avalia o prestador |
| Cancelada | Encerrada antes da conclusão | — |

:::danger[Ações irreversíveis]
Aprovar, reprovar, cancelar e concluir pedem confirmação e **não podem ser desfeitas**. Confira a proposta antes de confirmar.
:::

Depois da conclusão, avalie o prestador com uma nota de 1 a 5. A média aparece para os outros condomínios na hora de comparar propostas, sem identificar quem avaliou.

Para entender como essas situações são controladas no código, veja a [Visão geral da arquitetura](../arquitetura/visao-geral.md).
