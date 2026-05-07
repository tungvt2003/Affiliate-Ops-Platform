# ARCHITECTURE

## Architecture choice
Use a modular monorepo with:
- `apps/web` for the Next.js admin application
- `apps/api` for the NestJS backend
- `packages/config` for shared lint, formatting, and TypeScript config
- no additional shared runtime packages until duplication becomes real

This is intentionally a modular monolith.
It should feel like one system with strong internal boundaries, not a premature microservice setup.

## High-level design
### Frontend
- Next.js App Router
- Admin shell only for phase 1
- Server components where useful
- Client components for interactive tables, filters, and forms

### Backend
- NestJS REST API
- Swagger for API documentation
- Prisma with PostgreSQL
- Redis configured for caching and future BullMQ jobs
- JWT authentication with refresh token flow

## Major backend modules
- auth
- users
- creators
- products
- campaigns
- samples
- imports
- affiliate-orders
- commissions
- reconciliations
- analytics
- tasks
- audit-logs
- notifications (phase 2 if time allows)

## Domain principles
- Controllers should stay thin
- Services own business rules
- Prisma access stays in feature services for now; no generic repository layer yet
- Validation should happen at the edge
- Import parsing must not bypass validation
- Reconciliation logic should be explicit and testable
- Audit logs should capture material changes

## Data flow
### Import flow
1. User uploads affiliate export file
2. Backend creates import job record
3. File is parsed
4. Rows are validated and normalised
5. Duplicates are detected
6. Valid rows are inserted or upserted
7. Import summary is stored
8. Reconciliation and analytics views can use the cleaned data

### Reconciliation flow
1. Orders are grouped by campaign, creator, or date range
2. Commission rules are resolved
3. Estimated commission is calculated
4. Sample cost is attached where relevant
5. Summary metrics are generated for review

## Suggested monorepo structure
```text
apps/
  web/
  api/
packages/
  config/
  ui/            # optional later
  types/         # optional later
docs/
```

## Current implementation notes
- Prisma lives in `apps/api/prisma` so the backend remains the source of truth for the data model.
- Auth uses access tokens plus rotated refresh tokens stored as hashes on the user record.
- Role enforcement is implemented with Nest guards and decorators rather than a separate roles module.
- Audit logging is implemented for key create and update mutations in phase 1.
