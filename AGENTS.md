# AGENTS

## Project intent
This repository contains a portfolio-grade Affiliate Ops Platform for sellers, creator teams, and small agencies operating in social commerce.

The product focus is operations, not marketplace cloning.
We are building the internal system used to manage creators, campaigns, samples, orders, commissions, reconciliation, and analytics.

## Source of truth
- Product requirements: docs/PRD.md
- Architecture decisions: docs/ARCHITECTURE.md
- Delivery plan: docs/PLAN.md
- API and backend scope: docs/API.md

## Working principles
- Keep the architecture production-minded but not over-engineered
- Prioritise backend depth over flashy frontend volume
- Build a modular monolith before considering microservices
- Favour clear domain boundaries and predictable naming
- Reuse validation contracts where practical
- Record important trade-offs in docs

## Product boundaries
This is not a clone of TikTok Shop Seller Center.
This platform sits on top of affiliate operations and internal workflows.

It should solve:
- creator CRM
- campaign workflow
- sample tracking
- affiliate order import
- commission calculation
- reconciliation
- internal tasks and notes
- analytics dashboards

It should not attempt in the first milestone:
- direct marketplace checkout
- live streaming tooling
- ad buying
- full partner API sync
- mobile app
- multi-tenant enterprise complexity

## Preferred stack
- Frontend: Next.js + TypeScript
- Backend: NestJS
- Database: PostgreSQL
- ORM: Prisma
- Queue and caching: Redis + BullMQ
- Auth: JWT + refresh token
- Validation: class-validator or Zod
- Storage: local dev storage abstraction with future S3/MinIO support
- Documentation: Swagger/OpenAPI

## Repository shape
Use a minimal monorepo structure.

Expected target structure:
- apps/web
- apps/api
- packages/config
- packages/types (optional, only if truly useful)

Do not introduce unnecessary packages early.

## Engineering conventions
- Use strict TypeScript
- Use feature-based modules in NestJS
- Keep business logic out of controllers
- Keep Prisma access behind services/repositories where sensible
- Use DTOs and explicit validation
- Add audit logging for important mutations
- Add background jobs only where there is clear value

## Definition of done
A task is complete only if:
1. The code builds
2. Lint passes
3. The main user flow works locally
4. Environment variables are documented
5. Docs are updated where the design changed

## First milestone
Phase 1 must deliver one complete vertical slice:
- admin login
- creator management
- campaign management
- affiliate order import
- commission preview
- reconciliation summary
- dashboard overview

## Output expectations after each task
Always report:
1. What was completed
2. What remains
3. Risks or trade-offs
4. The next best task