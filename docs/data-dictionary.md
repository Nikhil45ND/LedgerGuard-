# Complete Enterprise Data Dictionary

## 1. Schema Definitions & Field Specifications

### 1.1 Invoices (`invoices`)
Represents customer billing statements generated within an organization.
* `_id` (`ObjectId`): Unique MongoDB primary key.
* `tenantId` (`ObjectId`, Required, Indexed): Scoping identifier linking invoice to its owning organization.
* `invoiceNumber` (`String`, Required): Human-readable sequential reference (e.g. `INV-2026-0001`).
* `customerId` (`ObjectId`, Required, Indexed): Reference to the billing client.
* `customerName` (`String`): Denormalized customer name snapshot.
* `customerEmail` (`String`, Lowercase): Recipient email address.
* `items` (`Array`): Line item objects containing `description`, `quantity`, `unitPrice` (minor units), and `amount`.
* `subtotal` (`Number`, Integer): Pre-tax line item total in minor currency units.
* `taxRatePercent` (`Number`): Applicable percentage tax rate (0–100).
* `tax` (`Number`, Integer): Calculated tax amount in minor units.
* `total` (`Number`, Integer): Gross invoice amount in minor units.
* `currency` (`String`, Uppercase): ISO-4217 currency code (e.g. `USD`, `INR`, `EUR`).
* `dueDate` (`Date`, Required): Payment due date.
* `status` (`String`, Enum): Current invoice lifecycle state (`draft`, `pending`, `paid`, `overdue`, `cancelled`).
* `paidAt` (`Date`): Timestamp of completed settlement.
* `paymentReference` (`String`): Transaction identifier generated upon successful payment.

### 1.2 Ledger Entries (`ledgerentries`)
Immutable financial double-entry records.
* `_id` (`ObjectId`): Unique ledger transaction record identifier.
* `tenantId` (`ObjectId`, Required, Indexed): Tenant context reference.
* `transactionId` (`String`, Unique): Unique transaction tracking code (`TXN-PAY-...`).
* `invoiceId` (`ObjectId`, Indexed): Reference to the related invoice.
* `type` (`String`, Enum): Transaction type (`INVOICE_CREATED`, `PAYMENT_RECEIVED`, `REFUND_ISSUED`, `PAYMENT_REVERSED`).
* `amount` (`Number`, Integer): Signed or absolute minor-unit transaction value.
* `status` (`String`, Enum): Execution outcome (`pending`, `completed`, `failed`, `reversed`).
* `idempotencyKey` (`String`): Client request key tied to this entry.
* `metadata` (`Mixed`): Extensible audit payload (payment method, actor ID, notes).

### 1.3 Idempotency Records (`idempotencyrecords`)
Temporary cache ensuring request replay safety.
* `_id` (`ObjectId`): Record identifier.
* `tenantId` (`ObjectId`, Required): Tenant context scope.
* `key` (`String`, Required): Client-provided unique request token.
* `operation` (`String`): Functional identifier (`PROCESS_PAYMENT`).
* `requestHash` (`String`): Deterministic SHA-256 digest of payload.
* `status` (`String`, Enum): In-flight state (`processing`, `completed`, `failed`).
* `responseCode` (`Number`): HTTP status code to replay.
* `responseData` (`Mixed`): JSON payload to replay.
* `expiresAt` (`Date`): Auto-purge TTL timestamp (24-hour expiration).
