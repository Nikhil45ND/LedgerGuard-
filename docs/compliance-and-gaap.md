# Regulatory Compliance & Double-Entry Accounting Alignment

## 1. Accounting Compliance Frameworks
Financial software must adhere to Generally Accepted Accounting Principles (GAAP) and International Financial Reporting Standards (IFRS).

## 2. Core Compliance Invariants in LedgerGuard

### 2.1 Principle of Non-Destructive Accounting
Under regulatory standards, transactions cannot be retroactively modified or deleted. 
* LedgerGuard enforces this at the Mongoose ORM layer by intercepting all destructive update and delete commands.
* If a billing error or dispute occurs, a compensating `REFUND_ISSUED` or `PAYMENT_REVERSED` transaction is recorded, preserving full audit history.

### 2.2 Traceability & Audit Trails
Every financial action leaves a verifiable digital footprint:
* `transactionId`: Cryptographically unique tracing token for cross-system audits.
* `idempotencyKey`: Direct link between the external client request and internal ledger mutation.
* `metadata`: Captures originating IP addresses, payment method tokens, and actor IDs.

### 2.3 Tax & Minor Unit Rounding Compliance
Tax regulations require strict rounding rules (e.g. half-to-even or nearest integer minor unit). 
* LedgerGuard guarantees zero rounding anomalies across line-item summations by computing tax on the aggregate subtotal minor units.
