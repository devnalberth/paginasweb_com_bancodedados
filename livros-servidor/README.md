# livros-servidor

Servidor Express + Mongoose para a prática DGT2815 - Integração de Páginas Web com Banco de Dados.

## Opção 1 – Execução tradicional (Node local)

Pré-requisitos
- Node.js 18+ e npm instalados
- MongoDB local (Compass ou serviço `mongod` rodando)

Instalação

```bash
cd "livros-servidor"
npm install
```

Variáveis de ambiente

Se o MongoDB não estiver em `mongodb://127.0.0.1:27017/livraria`, defina uma das variáveis abaixo antes de iniciar:

```bash
export MONGODB_URI='mongodb://user:pass@host:27017/livraria'
# ou
export MONGO_URL='mongodb://user:pass@host:27017/livraria'
```

Execução

```bash
npm start
```

O servidor escuta na porta 3030. Endpoints úteis:

- GET  /livros       -> lista todos os livros
- POST /livros       -> inclui um livro (JSON no body)
- DELETE /livros/:id -> remove um livro pelo _id

Teste rápido: abra http://localhost:3030/livros no navegador.

## Opção 2 – Execução via Docker (recomendado para demonstração)

Pré-requisito: Docker Desktop instalado e rodando.

Faça o build/subida dos serviços (MongoDB + API) com:

```bash
docker compose up --build
```

Isso criará dois contêineres:
- `livraria-mongo`: banco MongoDB acessível na porta 27017 (para Compass).
- `livraria-servidor`: servidor Express escutando em http://localhost:3030.

Para encerrar, pressione `Ctrl+C` e rode `docker compose down` se quiser remover os contêineres/parar o volume.

## Observações
- O arquivo `modelo/conexao.js` usa `MONGODB_URI` quando presente (Docker) e cai para `MONGO_URL` ou `localhost` em execuções locais.
- Os dados do Mongo no Docker ficam persistidos no volume `mongo-data` declarado no `docker-compose.yml`.

