# PLAN

## Objective
Deliver a portfolio-grade Affiliate Ops Platform with a strong NestJS backend and a credible admin dashboard.

## Delivery strategy
Build backend-first.
The frontend should only be deep enough to prove the backend and provide a polished demo surface.

## Phase 0 - Reset and project foundation
- [x] Replace old repository docs with the new project direction
- [x] Create monorepo structure
- [x] Set up pnpm workspaces
- [x] Set up shared lint and formatting config
- [x] Add root README
- [x] Add environment examples
- [x] Set up Docker services for PostgreSQL and Redis

## Phase 1 - Backend foundation
- [x] Scaffold NestJS app
- [x] Configure Prisma and PostgreSQL
- [x] Configure Swagger
- [x] Set up auth module
- [x] Set up roles and guards
- [x] Create creator, product, and campaign modules
- [x] Add seed script for demo data

## Phase 2 - Operations core
- [ ] Build sample tracking module
- [ ] Build import jobs module
- [ ] Add CSV/XLSX parsing
- [ ] Add affiliate orders module
- [ ] Add duplicate detection
- [ ] Add import error reporting
- [ ] Add audit log on important mutations

## Phase 3 - Reconciliation and analytics
- [ ] Build commission rules module
- [ ] Build reconciliation preview logic
- [ ] Build reconciliation batch persistence
- [ ] Build overview analytics endpoints
- [ ] Add top creator and campaign endpoints
- [ ] Add jobs for heavier processing where useful

## Phase 4 - Frontend admin
- [x] Scaffold Next.js admin app
- [ ] Build auth pages
- [ ] Build dashboard overview
- [ ] Build creators list and detail pages
- [ ] Build campaigns list and detail pages
- [ ] Build import jobs pages
- [ ] Build reconciliation summary pages

## Phase 5 - Portfolio polish
- [ ] Improve empty, loading, and error states
- [ ] Add demo seed data
- [ ] Finalise README with setup and architecture notes
- [ ] Capture screenshots
- [ ] Prepare interview talking points
- [ ] Prepare CV bullets

## Priority order
1. Auth
2. Creators
3. Campaigns
4. Imports
5. Affiliate orders
6. Commission rules
7. Reconciliation preview
8. Dashboard analytics
9. Frontend polish

## What good looks like
A reviewer should be able to:
- sign in
- create creators and campaigns
- upload an affiliate order file
- inspect imported records
- preview commission and reconciliation
- understand the architecture from the docs

## Current focus
Phase 2 backend modules: sample tracking, import jobs, and affiliate order ingestion
