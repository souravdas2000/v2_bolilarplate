# GDPR Data Retention Policy

## Retention Periods

| Data Type         | Retention Period   | Action After         | Automated |
|-------------------|--------------------|----------------------|-----------|
| User account      | Until deletion req | Anonymise then delete| Manual    |
| Audit logs        | 90 days            | Hard delete          | Yes (cron)|
| Payment records   | 7 years (legal)    | Archive to cold store| Yes       |
| Session tokens    | 30 days            | Hard delete          | Yes (cron)|
| Marketing data    | Until consent revoked | Delete           | Yes       |

## Cron Jobs Required
- cleanup-expired-tokens.job.ts (exists ✓)
- cleanup-audit-logs.job.ts (add if audit logging active)
- anonymise-deleted-users.job.ts (add)

## Right to Erasure Flow
When DELETE /api/v1/users/me/data is called:
1. Anonymise PII (replace with [DELETED] values)
2. Delete refresh tokens
3. Cancel active subscriptions
4. Retain payment records (legal obligation — anonymise only)
5. Log erasure event in audit log
