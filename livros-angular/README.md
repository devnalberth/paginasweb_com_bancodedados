# Livros Angular

Cliente Angular para o catálogo de livros utilizado no curso. Ele consome o backend Express disponível em `../livros-servidor`, exibindo a lista de obras e permitindo novos cadastros.

## Pré-requisitos

- Node.js 18+
- npm 10+
- Backend `livros-servidor` rodando em `http://localhost:3030` (via `npm start` ou `docker compose up` na pasta correspondente)

## Instalação

```bash
cd livros-angular
npm install
```

## Scripts úteis

| Comando | Descrição |
| --- | --- |
| `npm start` | Sobe o app em modo desenvolvimento (`http://localhost:4200`). |
| `npm run build` | Gera build otimizado em `dist/livros-angular`. |
| `npm test` | Executa testes unitários com Vitest. |

## Fluxo da aplicação

1. A página **Catálogo** busca os livros do backend, mostrando estados de carregamento, erro e lista vazia. Também permite excluir registros.
2. Em **Novo Livro**, o formulário envia os dados para o backend. Há validação mínima e indicador de salvamento.
3. As editoras disponíveis são carregadas de um serviço simples (`ControleEditoraService`).

## Estrutura principal

- `src/app/controle-livros.ts`: serviço que integra com a API `/livros`.
- `src/app/livro-lista`: componentes e template da lista.
- `src/app/livro-dados`: formulário de inclusão.
- `src/app/app.html`: layout com navbar Bootstrap compartilhada com os outros clientes do projeto.

## Dicas

- Certifique-se de que o MongoDB (local ou via Docker) e o backend estejam ativos antes de abrir o Angular, caso contrário a lista mostrará a mensagem de erro.
- O app utiliza Bootstrap importado em `src/styles.css`. Você pode customizar os estilos globais por lá.
