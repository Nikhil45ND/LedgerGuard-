# High-Concurrency & Race-Condition Engineering Analysis

## 1. Concurrency Challenges in Modern Billing Systems
When dealing with online payments, two primary race hazards occur:
1. **The Double-Click Phenomenon**: A customer rapidly triggers multiple form submits before the UI button enters a disabled state.
2. **Webhook / Client Retries**: Network latency causes client-side timeout before the HTTP 200 response reaches the browser; the client or payment gateway triggers automated retries.

## 2. Comparative Analysis: Locking Strategies

| Strategy | Advantages | Drawbacks | Why LedgerGuard Chose This |
| :--- | :--- | :--- | :--- |
| **Optimistic Concurrency Control (OCC)** | No lock management overhead | High failure rate under intense contention; requires client-side retry logic | Unsuitable for payments where clients expect immediate certainty |
| **Pessimistic DB Row Locking** | High consistency | Database engine bottleneck; high resource consumption across worker pools | Degrades database throughput under heavy load |
| **Distributed Redis Mutex (`SET NX PX`)** | In-memory speed (<5ms), sub-second resolution, decoupled from DB | Requires safe lock token verification | **Adopted**: Combines sub-millisecond execution with guaranteed mutual exclusion |

## 3. Mathematical Verification of Safety
* Let $T$ be the transaction execution duration ($\approx 50\text{ms}$).
* Let $TTL$ be the distributed lock lease ($5000\text{ms}$).
* Because $TTL \gg T$, the lock guarantees exclusivity throughout the entire ACID write lifecycle.
* The atomic Lua release script verifies $Token_{release} == Token_{acquired}$ before invoking `DEL`, eliminating accidental unlocks caused by clock skew or process suspension.
