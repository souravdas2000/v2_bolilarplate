# HIPAA Access Controls

## Minimum Necessary Principle
Each role sees only the minimum PHI required for their function.

## Role-Based PHI Access

| Role           | Can View              | Cannot View           |
|----------------|-----------------------|-----------------------|
| PATIENT        | Own records only      | Other patients        |
| DOCTOR         | Assigned patients     | Unassigned patients   |
| NURSE          | Ward patients         | Other wards, billing  |
| BILLING        | Insurance/payment     | Clinical notes        |
| ADMIN          | All (logged always)   | Nothing excluded      |
| AUDITOR        | Audit logs only       | PHI directly          |

## Session Controls
- Automatic logout after 15 minutes inactivity
- Re-authentication required for sensitive operations
- Concurrent session limit: 1 per user

## Emergency Access (Break-the-Glass)
- Override for emergency access to any record
- Requires documented reason
- Always triggers immediate alert to compliance officer
- Audit log entry mandatory
