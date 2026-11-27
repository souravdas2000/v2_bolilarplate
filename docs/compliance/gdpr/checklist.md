# GDPR Developer Checklist

Run this checklist before every PR that touches user data.

## Data Collection
- [ ] Only collecting data that is necessary for the feature
- [ ] Consent collected before processing where required
- [ ] Consent timestamp and version stored

## Data Storage
- [ ] PII fields encrypted at rest
- [ ] No PII written to logs
- [ ] Data stored in EU region only

## Data Access
- [ ] Endpoint requires authentication
- [ ] User can only access their own data
- [ ] Admin access logged in audit trail

## Data Deletion
- [ ] Retention period tagged in schema comment
- [ ] Deletion/anonymisation logic exists
- [ ] Cron job handles automatic cleanup

## Third Party
- [ ] No PII sent to unapproved third parties
- [ ] All processors have signed DPA
