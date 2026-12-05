# Security Spec — Agendamento Unhas com Lucy

## 1. Data Invariants
1. Client PII (`clientName`, `clientPhone`, `notes`) in `/appointments/{appointmentId}` can NEVER be read (`get` or `list`), updated, or deleted by non-admin callers.
2. Public booking creation must write an `/appointments/{appointmentId}` document atomically alongside its primary `/slot_locks/{slotKey}` document via `existsAfter(...)`, enforcing `status == 'confirmado'`, server timestamps (`request.time`), strict key allowlists, and non-negative consistent totals (`totalPrice == servicesTotal + therapyFee`, `therapyFee == 25` or `0`).
3. `/slot_locks/{slotKey}` contains zero PII (`date`, `time`, `appointmentId`, `status`, `createdAt`) and enforces single-slot uniqueness on `create` so concurrent duplicate reservations for the same date and 30-minute interval are rejected server-side.
4. Only verified admin (`request.auth.token.email == 'lucirocha729@gmail.com' && request.auth.token.email_verified == true` or `/admins/$(request.auth.uid)`) can read/list/update/delete `/appointments`, manage `/services`, manage `/blocked_slots`, or delete/reallocate `/slot_locks`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `get` / `list` on `/appointments` -> `PERMISSION_DENIED`
2. Authenticated non-admin `get` / `list` on `/appointments` -> `PERMISSION_DENIED`
3. Unverified email spoof claim matching admin email with `email_verified: false` -> `PERMISSION_DENIED`
4. Shadow field injection (`isAdmin: true`) on `/appointments` create -> `PERMISSION_DENIED`
5. Fake `status: 'concluido'` on initial public `/appointments` create -> `PERMISSION_DENIED`
6. Orphan `/appointments` create without atomic `/slot_locks` creation (`existsAfter` fails) -> `PERMISSION_DENIED`
7. Orphan `/slot_locks` create without atomic `/appointments` creation -> `PERMISSION_DENIED`
8. Duplicate `/slot_locks/{date}_{slot}` creation on an already-booked slot -> `ALREADY_EXISTS` / `PERMISSION_DENIED`
9. Client timestamp tampering (`createdAt != request.time`) on create -> `PERMISSION_DENIED`
10. Over-limit string (`clientName` > 100 chars or path `appointmentId` > 128 chars) -> `PERMISSION_DENIED`
11. Unbounded arrays (`serviceIds.size() > 12` or `slotKeys.size() > 16`) -> `PERMISSION_DENIED`
12. Public user attempt to mutate `/services` prices or `/blocked_slots` -> `PERMISSION_DENIED`
