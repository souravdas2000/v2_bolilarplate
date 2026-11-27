# HIPAA Developer Checklist

Run before every PR that involves PHI.

## Encryption
- [ ] All PHI fields encrypted at rest (AES-256)
- [ ] TLS 1.2+ enforced on all endpoints
- [ ] Encryption keys stored in secrets manager (not in code)

## Access Control
- [ ] Minimum necessary access applied
- [ ] Role check added to every PHI endpoint
- [ ] No PHI accessible without authentication

## Audit Logging
- [ ] AuditLogService called for every PHI read
- [ ] AuditLogService called for every PHI write
- [ ] Failed access attempts logged

## Data Handling
- [ ] No PHI in URL parameters
- [ ] No PHI in log messages or error responses
- [ ] No PHI in test fixtures (use synthetic data)

## Session
- [ ] Session timeout configured (15 min)
- [ ] Session invalidated on logout
