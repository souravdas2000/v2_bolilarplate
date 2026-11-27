# GDPR + HIPAA Conflict Resolution

## Key Conflicts and How We Resolve Them

| Topic            | GDPR Rule               | HIPAA Rule             | Resolution             |
|------------------|-------------------------|------------------------|------------------------|
| Retention period | Delete when no longer   | Min 6 years            | Keep 6 years, then delete |
| Right to erasure | Must delete on request  | Must retain 6 years    | Anonymise, retain structure |
| Consent          | Explicit consent needed | Treatment assumed OK   | Collect consent always |
| Data portability | Must provide export     | No equivalent          | Implement export       |
| Breach notice    | 72 hours to authority   | 60 days to individuals | Follow 72-hour rule    |

## Anonymisation Strategy (resolves erasure vs retention conflict)
When user requests deletion:
1. Replace all GDPR PII with [ANONYMISED]
2. Replace all HIPAA PHI with [ANONYMISED-PHI]
3. Retain record structure for HIPAA 6-year requirement
4. Record is no longer identifiable — satisfies GDPR erasure
5. Log anonymisation event in both audit trails
