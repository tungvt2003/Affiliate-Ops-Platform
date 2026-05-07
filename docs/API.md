# API

## API goal
Build a clear and credible NestJS API for an internal operations platform.
The API should demonstrate domain modelling, validation, background processing, and reconciliation logic.

## Implemented in the current scaffold
- Auth
- Creators
- Products
- Campaigns
- Audit logs

All implemented endpoints are documented through Swagger at `/api/docs`.

## Phase 1 modules and endpoints

## 1. Auth
### POST /auth/login
Authenticate user and return access token plus refresh token

### POST /auth/refresh
Refresh access token

### GET /auth/me
Return current user profile and role

## 2. Creators
### GET /creators
List creators with search, filters, and pagination

### POST /creators
Create creator

### GET /creators/:id
Get creator details

### PATCH /creators/:id
Update creator

### PATCH /creators/:id/status
Update creator pipeline status

## 3. Products
### GET /products
List products

### POST /products
Create product

### GET /products/:id
Get product details

### PATCH /products/:id
Update product

## 4. Campaigns
### GET /campaigns
List campaigns

### POST /campaigns
Create campaign

### GET /campaigns/:id
Get campaign details

### PATCH /campaigns/:id
Update campaign

### POST /campaigns/:id/creators
Attach creator to campaign

### PATCH /campaigns/:id/creators/:campaignCreatorId
Update campaign creator stage or agreed commission

## 5. Samples
### GET /samples
List sample requests

### POST /samples
Create sample request

### GET /samples/:id
Get sample request details

### PATCH /samples/:id
Update sample request

### PATCH /samples/:id/shipping-status
Update shipping status

## 6. Imports
### POST /imports/orders
Upload affiliate order file and create import job

### GET /imports
List import jobs

### GET /imports/:id
Get import job details and row summary

### GET /imports/:id/errors
Get invalid rows or error messages

## 7. Affiliate Orders
### GET /affiliate-orders
List imported orders with filters

### GET /affiliate-orders/:id
Get order details

### PATCH /affiliate-orders/:id/link
Link order to creator, campaign, or product when auto-matching is incomplete

## 8. Commission Rules
### GET /commission-rules
List rules

### POST /commission-rules
Create rule

### GET /commission-rules/:id
Get rule details

### PATCH /commission-rules/:id
Update rule

## 9. Reconciliations
### POST /reconciliations/preview
Generate preview summary for a date range or campaign

### POST /reconciliations
Create saved reconciliation batch

### GET /reconciliations
List reconciliation batches

### GET /reconciliations/:id
Get reconciliation detail

## 10. Analytics
### GET /analytics/overview
Return high-level dashboard metrics

### GET /analytics/top-creators
Return top creators by selected metric

### GET /analytics/top-campaigns
Return top campaigns by selected metric

### GET /analytics/orders-trend
Return orders and revenue over time

### GET /analytics/commission-exposure
Return projected commission and cost view

## 11. Tasks
### GET /tasks
List tasks

### POST /tasks
Create task

### PATCH /tasks/:id
Update task

## 12. Audit Logs
### GET /audit-logs
List audit logs with filters

## Current implementation notes
- Auth issues short-lived access tokens plus rotated refresh tokens.
- Role checks are enforced through JWT and Nest guards.
- Campaigns currently support product linking at create or update time and creator attachment via dedicated endpoints.
- Imports, affiliate orders, commissions, reconciliations, analytics, tasks, and sample tracking remain planned work.

## Important backend behaviours
### Import pipeline
- accept CSV and XLSX
- validate headers
- normalise dates and amounts
- detect duplicate external order IDs
- store row-level errors
- keep import history

### Commission calculation
Support at least:
- percentage rule
- flat rule

Rule resolution priority:
1. campaign creator agreement
2. campaign rule
3. default rule

### Reconciliation summary
For phase 1, compute:
- gross revenue
- estimated commission
- sample cost
- net contribution

## DTO guidance
Use explicit DTOs for all create and update endpoints.
Do not expose Prisma models directly.

## Validation guidance
Validate:
- enum fields
- dates
- money values
- pagination inputs
- upload file type and size

## Swagger
Document all phase 1 endpoints.
The API must be easy to explore during a portfolio demo.
