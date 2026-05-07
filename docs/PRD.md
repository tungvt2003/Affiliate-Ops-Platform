# PRD

## Product name
Affiliate Ops Platform

## Product summary
Affiliate Ops Platform is an internal operations system for social commerce teams.
It helps sellers, creator teams, and agencies manage creator relationships, campaigns, product seeding, imported affiliate orders, commission calculation, and reconciliation in one place.

## Why this product exists
Affiliate operations often break across spreadsheets, chat tools, marketplace exports, and manual checking.
Teams need one operational workspace to:
- track creators
- manage campaign lifecycle
- monitor sample shipments
- import and clean affiliate order data
- estimate and reconcile commissions
- understand profitability

## Target users
### 1. Owner
Needs visibility across revenue, commission exposure, and campaign profitability.

### 2. Operations manager
Needs to manage creator pipeline, campaigns, order imports, and exceptions.

### 3. Creator manager
Needs to track creator status, communication progress, content delivery, and sample fulfilment.

### 4. Finance or accountant
Needs reconciliation reports, commission totals, payout readiness, and cost visibility.

## Core jobs to be done
- As an operator, I want to import affiliate order data so I can avoid manual spreadsheet tracking
- As a creator manager, I want to track each creator and campaign stage so I know what needs action
- As finance, I want to reconcile orders and commissions so I can estimate payout and profit
- As an owner, I want dashboard insights so I can see which creators and campaigns are actually working

## First release scope
### A. Authentication and access
- Email and password login
- Role-based permissions
- Protected admin area

### B. Creator CRM
- Create and edit creator profiles
- Assign platform handle, category, contact details, notes, and status
- Track creator pipeline stages

### C. Campaign management
- Create campaigns
- Link creators and products to campaigns
- Track campaign stage and deadlines
- Store campaign notes

### D. Sample tracking
- Record sample requests and dispatch
- Track shipping status
- Track sample cost

### E. Affiliate order import
- Upload CSV or XLSX export
- Validate rows
- Normalise fields
- Detect duplicates
- Save import logs
- Save imported affiliate orders

### F. Commission preview
- Configure commission rules
- Preview estimated commission by creator, campaign, and order set

### G. Reconciliation summary
- Show gross revenue
- Show estimated commission
- Show sample costs
- Show net contribution or simplified profit view

### H. Analytics dashboard
- Overview metrics
- Top creators
- Top campaigns
- Orders over time
- Commission exposure
- Import health

## User flow for first milestone
1. Admin signs in
2. Admin creates creators
3. Admin creates a campaign
4. Admin uploads affiliate order export
5. System parses and stores orders
6. System applies commission rules
7. Admin reviews reconciliation summary
8. Admin views dashboard insights

## Key entities
- User
- Role
- Creator
- Product
- Campaign
- CampaignCreator
- SampleRequest
- AffiliateOrder
- CommissionRule
- ReconciliationBatch
- ImportJob
- AuditLog
- Task

## Non-functional requirements
- Responsive admin interface
- Clean domain boundaries
- Clear error messages
- Background job support for heavy imports
- Auditability for important changes
- Sensible demo data for portfolio presentation

## Out of scope for first release
- Real-time marketplace sync
- Multi-shop enterprise billing
- Ad platform integration
- Creator payment transfer
- Mobile application
- AI recommendation engine

## Success criteria for portfolio version
- Backend architecture is understandable and credible
- Data import and reconciliation flow works end to end
- Dashboard is visually strong enough for interviews
- README makes local setup easy
- Project can be demoed in under 10 minutes