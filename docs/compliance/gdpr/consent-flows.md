# GDPR Consent Flows

## Consent Types Required

| Consent Type      | When Collected     | Stored In          | Withdrawable |
|-------------------|--------------------|--------------------|--------------|
| Terms of service  | Registration       | users.tos_accepted | No (required)|
| Marketing emails  | Registration/Profile| users.marketing_consent | Yes    |
| Analytics cookies | First visit        | users.analytics_consent | Yes    |

## Implementation Rules
- Consent must be explicit (no pre-ticked boxes)
- Timestamp and version of consent must be recorded
- Withdrawal must be as easy as giving consent
- Re-consent required if purpose changes

## DB Fields Required
Add to users table:
- tos_accepted_at: DateTime
- tos_version: String
- marketing_consent: Boolean (default false)
- marketing_consent_at: DateTime nullable
- analytics_consent: Boolean (default false)
