# Final Demonstration & Mentor Evaluation Script

## 1. Demonstration Outline
This guide provides an end-to-end execution script for the final project defense and live mentor evaluation.

## 2. Terminal Demonstration Flow

### Step 1: Execute Automated Unit Test Suite
```bash
cd server
npm test
```
* **Expected Outcome**: 22 unit tests passing in `< 3.0` seconds across 6 suites with zero failures.
* **Demonstrated Capabilities**: Mathematical minor-unit precision, Redis lock contention handling, and idempotency state machines.

### Step 2: Live Seed & Duplicate Payment Replay
```bash
npm run seed
```
* **Observed Output**:
  1. Creates invoice `INV-2026-0001` with $130 subtotal + $13 tax = $143 total.
  2. Processes payment with a unique `Idempotency-Key` and transitions status to `PAID`.
  3. Re-sends the exact same request: the engine intercepts the key and outputs `isReplay: true` without double charging.

### Step 3: MongoDB Compass Visual Inspection
1. Navigate to database: `ledgerguard`.
2. Inspect collections:
   * `invoices`: Verify invoice document status and line items.
   * `ledgerentries`: Verify immutable double-entry records (`INVOICE_CREATED`, `PAYMENT_RECEIVED`).
   * `idempotencyrecords`: Inspect SHA-256 hash digest and cached response payload.
