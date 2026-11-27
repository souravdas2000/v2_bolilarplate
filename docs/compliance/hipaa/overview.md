# HIPAA Compliance Overview

## Scope
This project handles Protected Health Information (PHI).
Must comply with HIPAA Privacy Rule and Security Rule.

## What is PHI in This Project
Any information that can identify a patient AND relates to:
- Past, present, or future health condition
- Healthcare provision
- Payment for healthcare

## Key Rules for Developers
- PHI must be encrypted at rest (AES-256) and in transit (TLS 1.2+)
- All access to PHI must be logged in audit trail
- Minimum necessary access principle — no more data than needed
- No PHI in logs, error messages, or URLs
- Automatic session timeout after 15 minutes of inactivity
- Business Associate Agreements (BAA) required for all vendors

## Claude Instructions
When building any feature that touches PHI:
1. Check docs/compliance/hipaa/phi-data-map.md
2. Add audit log entry for every PHI access
3. Apply field-level encryption to all PHI fields
4. Never include PHI in error messages or logs
5. Check access-controls.md for minimum necessary rules
