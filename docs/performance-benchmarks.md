# Database Indexing & Performance Specifications

## 1. Indexing Strategy & Query Optimization
All collections feature compound indexes designed around high-frequency queries to guarantee index-covered reads without full-collection scans.

| Collection | Compound Index | Query Target | Performance Benefit |
| :--- | :--- | :--- | :--- |
| `invoices` | `{ tenantId: 1, invoiceNumber: 1 }` (Unique) | O(1) invoice lookups & collision defense | Prevents duplicate invoice numbers per tenant |
| `invoices` | `{ tenantId: 1, status: 1, createdAt: -1 }` | Paginated invoice lists filtered by status | Enables index-covered sort and pagination |
| `invoices` | `{ tenantId: 1, customerId: 1 }` | Customer statement generation | Speeds up customer history lookups |
| `ledgerentries`| `{ tenantId: 1, createdAt: -1 }` | Audit trail queries in descending chronological order | Eliminates in-memory sorting on ledger queries |
| `ledgerentries`| `{ tenantId: 1, type: 1, status: 1 }` | Dashboard summary aggregations | Fast pipeline matching for total collections |
| `idempotencyrecords` | `{ tenantId: 1, key: 1 }` (Unique) | Real-time idempotency checks | O(1) key verification on payment arrival |
| `idempotencyrecords` | `{ expiresAt: 1 }` (TTL: 0) | Automated zero-overhead background cleanup | Automatic database self-pruning after 24h |

## 2. Latency Targets & Benchmarks
* **Lock Acquisition Latency (Redis)**: `< 10ms`
* **Invoice Generation & Ledger Write**: `< 75ms`
* **Idempotent Response Cache Replay**: `< 12ms`
* **Dashboard Summary Aggregation Pipeline**: `< 40ms` (across 10,000+ entries)
