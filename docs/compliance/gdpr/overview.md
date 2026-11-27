# GDPR Compliance Overview

## Scope
This project processes personal data of EU residents.
All features must comply with GDPR (EU 2016/679).

## Key Principles for Developers
- Data minimisation: collect only what is needed
- Purpose limitation: use data only for stated purpose
- Storage limitation: delete data after retention period
- Integrity: encrypt PII at rest and in transit
- Rights: users can request export, deletion, correction

## Active GDPR Features in This Project
- Consent management: docs/compliance/gdpr/consent-flows.md
- Data retention jobs: src/modules/scheduling/jobs/
- Right to erasure endpoint: DELETE /api/v1/users/me/data
- Data export endpoint: GET /api/v1/users/me/data/export

## Claude Instructions
When building any feature that touches user data:
1. Check docs/compliance/gdpr/data-map.md
2. Ensure no PII is logged (check logging.interceptor.ts)
3. Apply field-level encryption for sensitive fields
4. Add data retention tag to any new personal data table
