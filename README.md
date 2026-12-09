# Projeto 1 — API de Gestão de Despesas MEI

API REST em TypeScript e Node.js para gestão de despesas de MEI, com autenticação.

## Tecnologias

- TypeScript
- Node.js

## Como rodar

```bash
npm install
node ./node_modules/typescript/bin/tsc
node async-demo.js

## O que aprendi até aqui
    tipos em TypeScript
        Criei types.ts com as interfaces Usuario, Categoria e Despesa.
        
        Dinheiro é inteiro em centavos, por causa do erro de ponto flutuante (0.1 + 0.2 não dá 0.3 exato).

        Nenhum campo é opcional todo dado precisa estar presente.

    async/await:
        promise é uma promessa de que um valor vai chegar no futuro.

        await espera esse valor chegar antes de continuar

        escrevi buscarUsuarioPorId, listarDespesas e somarDespesasDaCategoria.

        O erro de categoria inexistente é tratado, sem quebrar o programa.

        Os dois totais deram 19000

    Git:
        criei o repositório público no GitHub e fiz 5 commits pequenos, cada um com uma mensagem descritiva.

        Aprendi gitignore, o --amend para corrigir uma mensagemde commit eo push com autenticação.

