# Pipeline de Integracao Continua com GitHub Actions

Este projeto possui uma pipeline de CI para validar automaticamente os testes do servico de pagamento em diferentes cenarios de execucao.

## Objetivos atendidos

- Execucao por push.
- Execucao manual.
- Execucao agendada.
- Geracao de relatorio de testes.
- Armazenamento/publicacao do relatorio na pipeline.

## Estrutura

- Workflow de CI: `.github/workflows/ci.yml`
- Testes automatizados (Mocha): `test/ServicoDePagamento.test.js`
- Scripts de testes e relatorio: `package.json`

## Como funciona a pipeline

O workflow usa o GitHub Actions com os seguintes gatilhos:

- `push` nas branches `main` e `master`.
- `workflow_dispatch` para execucao manual na aba Actions do GitHub.
- `schedule` com cron `15 17 * * 1-5` (segunda a sexta, 17:15 UTC, 14:15 no horario de Brasilia).

Etapas executadas:

1. Checkout do codigo.
2. Configuracao do Node.js 20.
3. Instalacao de dependencias com `npm ci`.
4. Execucao dos testes com `npm run test:ci`.
5. Upload do relatorio como artefato da execucao.

## Relatorio de testes

O script `test:ci` gera um arquivo XML no formato xUnit:

- Arquivo gerado: `reports/test-results.xml`

Comando usado:

```bash
npm run test:ci
```

Esse arquivo e publicado como artefato com o nome `relatorio-de-testes` e retencao de 30 dias.

## Scripts disponiveis

No `package.json`:

- `npm test`: roda os testes localmente com saida padrao do Mocha.
- `npm run test:ci`: roda testes com reporter xUnit e gera o XML em `reports/test-results.xml`.

## Como executar localmente

```bash
npm ci
npm test
```

Para simular a geracao de relatorio da pipeline:

```bash
npm run test:ci
```

## Conceitos utilizados

- **Integracao Continua (CI)**: validacao automatica do codigo a cada alteracao para reduzir regressao.
- **Triggers de pipeline**:
  - Evento (`push`)
  - Manual (`workflow_dispatch`)
  - Tempo agendado (`schedule` com cron)
- **Ambiente reprodutivel**: uso de `npm ci` para instalar exatamente o que esta no lockfile.
- **Artefatos de build/teste**: publicacao de arquivos de saida da pipeline para auditoria e rastreabilidade.
- **Relatorio xUnit**: formato padrao amplamente aceito por ferramentas de QA e dashboards de CI.

## Observacoes

- Se quiser rodar em outras branches no `push`, basta ajustar a secao `on.push.branches` do workflow.
- O agendamento usa horario UTC.
