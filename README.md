# Affiliate Ops Platform

A backend-first monorepo for social commerce operations teams managing creators, products, campaigns, and the workflows behind affiliate commerce.

## Minimal monorepo structure
```text
apps/
  api/        NestJS API, Prisma schema, seed data, Swagger
  web/        Next.js admin shell
packages/
  config/     shared ESLint, Prettier, and TypeScript base config
docs/
```

This stays intentionally small:
- `apps/api` owns the backend, Prisma schema, auth, roles, and feature modules
- `apps/web` is scaffolded but intentionally thin in Phase 1
- `packages/config` only holds shared config files, not runtime code

## Stack
- `apps/web`: Next.js + TypeScript
- `apps/api`: NestJS + TypeScript
- PostgreSQL
- Prisma
- Redis
- Swagger / OpenAPI
- pnpm workspaces

## Implemented now
- Root pnpm workspace and shared config package
- Docker Compose for PostgreSQL and Redis
- NestJS API scaffold with Swagger
- Prisma schema and seed data
- JWT auth with refresh token rotation
- Role-based guards
- Creator, product, and campaign modules
- Audit logging for important mutations
- Next.js admin shell scaffold

## Local setup
1. Copy `.env.example` to `.env` if you want custom Docker ports or credentials.
2. Copy [apps/api/.env.example](/d:/VanTung/Web/Project/Goal/apps/api/.env.example) to `apps/api/.env`.
3. Copy [apps/web/.env.example](/d:/VanTung/Web/Project/Goal/apps/web/.env.example) to `apps/web/.env.local`.
4. Start infrastructure with `docker compose up -d`.
5. Install dependencies with `pnpm install`.
6. Generate Prisma client with `pnpm db:generate`.
7. Run migrations with `pnpm db:migrate`.
8. Seed demo data with `pnpm db:seed`.
9. Start the API with `pnpm dev:api`.
10. Start the web app with `pnpm dev:web`.

## Default demo accounts
- Admin: `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
- Manager: `SEED_MANAGER_EMAIL` / `SEED_MANAGER_PASSWORD`

## Useful URLs
- API base: `http://localhost:4000/api`
- Swagger: `http://localhost:4000/api/docs`
- Web: `http://localhost:3000`

## Documentation
- Agent instructions: [AGENTS.md](/d:/VanTung/Web/Project/Goal/AGENTS.md)
- Product requirements: [docs/PRD.md](/d:/VanTung/Web/Project/Goal/docs/PRD.md)
- Architecture: [docs/ARCHITECTURE.md](/d:/VanTung/Web/Project/Goal/docs/ARCHITECTURE.md)
- Delivery plan: [docs/PLAN.md](/d:/VanTung/Web/Project/Goal/docs/PLAN.md)
- API scope: [docs/API.md](/d:/VanTung/Web/Project/Goal/docs/API.md)

## Status
Phase 0 and Phase 1 are scaffolded and implemented. Phase 2 starts with sample tracking and affiliate order import.
