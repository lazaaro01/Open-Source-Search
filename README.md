# Open Source Explorer

API para descobrir e explorar projetos open source no GitHub. Construída com NestJS, Prisma ORM, PostgreSQL, Redis e integração com a GraphQL API do GitHub.

## Stack

- **Runtime**: Node.js 20
- **Framework**: NestJS 11 (TypeScript)
- **ORM**: Prisma 6
- **Banco**: PostgreSQL 16
- **Cache**: Redis 7
- **API GitHub**: GraphQL (v4)
- **Infra**: Docker / Docker Compose

## Funcionalidades

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/repositories/search?language=typescript` | Buscar repositórios por linguagem |
| GET | `/api/repositories/:owner/:repo` | Detalhes de um repositório |
| GET | `/api/issues/good-first?language=typescript` | Good first issues por linguagem |
| POST | `/api/favorites` | Favoritar um repositório |
| GET | `/api/favorites` | Listar favoritos |
| GET | `/api/health` | Health check |
| GET | `/api/docs` | Documentação Swagger |

## Como Rodar

### Com Docker (recomendado)

```bash
# Sobe PostgreSQL, Redis e a API
docker compose up -d

# Aplica as migrations
npx prisma migrate dev --name init
```

### Sem Docker

```bash
# Instalar dependências
npm install

# Gerar Prisma Client
npx prisma generate

# Iniciar em modo dev
npm run start:dev
```

Acesse a API em `http://localhost:3000/api/health`.

## Estrutura do Projeto

```
src/
├── common/           # Filtros, interceptors, decorators
├── config/           # Configs (database, redis, github)
├── prisma/           # PrismaService global
├── modules/
│   ├── github/       # Cliente GraphQL + cache Redis
│   ├── repositories/ # CRUD de repositórios
│   ├── issues/       # Busca de good first issues
│   ├── favorites/    # Favoritos (PostgreSQL)
│   └── health/       # Health check
├── app.module.ts
└── main.ts
```

## Cache

As buscas para a API do GitHub são cacheadas no Redis por 10 minutos:

| Chave | Exemplo |
|-------|---------|
| `repositories:{language}` | `repositories:typescript` |
| `issues:{language}` | `issues:typescript` |
| `repository:{owner}:{repo}` | `repository:nestjs:nest` |

## Variáveis de Ambiente

Copie `.env.example` para `.env` e preencha:

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | URL do PostgreSQL |
| `REDIS_URL` | URL do Redis |
| `GITHUB_TOKEN` | Token de acesso do GitHub (GraphQL) |
| `PORT` | Porta da aplicação (padrão: 3000) |

## Testes

```bash
npm run test        # Testes unitários
npm run test:e2e    # Testes e2e
npm run test:cov    # Cobertura
```