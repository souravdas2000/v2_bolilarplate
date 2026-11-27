# HIPAA PHI Data Map

## PHI Fields in This Project

| Field              | Table        | PHI Type           | Encryption    |
|--------------------|--------------|--------------------|-|
| patient_name       | patients     | Direct identifier  | AES-256 at rest |
| date_of_birth      | patients     | Direct identifier  | AES-256 at rest |
| diagnosis          | records      | Health information | AES-256 at rest |
| treatment_notes    | records      | Health information | AES-256 at rest |
| prescription       | prescriptions| Health information | AES-256 at rest |
| insurance_id       | patients     | Financial/health   | AES-256 at rest |

## Safe Harbour De-identification
These fields must be removed/generalised before sharing data:
- Name, address, dates (except year), phone, email, SSN,
  medical record numbers, IP addresses, photos

## Business Associates (BAA Required)

| Vendor   | Purpose              | BAA Status |
|----------|----------------------|------------|
| AWS      | Infrastructure/S3    | Signed ✓   |
| Stripe   | Payments             | Signed ✓   |
| Twilio   | SMS notifications    | Signed ✓   |
