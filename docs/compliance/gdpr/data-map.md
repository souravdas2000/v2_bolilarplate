# GDPR Data Map

## What is Personal Data in This Project

| Field         | Table       | Category        | Encryption | Retention  |
|---------------|-------------|-----------------|------------|------------|
| email         | users       | Contact data    | At rest    | Until deletion |
| name          | users       | Identity data   | At rest    | Until deletion |
| ip_address    | audit_logs  | Technical data  | No         | 90 days    |
| payment_info  | payments    | Financial data  | At rest    | 7 years    |
| health_data   | records     | Special category| At rest+   | 5 years    |

## Data Processors (Third Parties)
- Stripe: payment data (DPA signed ✓)
- AWS S3: file storage (DPA signed ✓)
- SendGrid: email delivery (DPA signed ✓)

## Data Flows
- Data enters via: registration, profile update, payment
- Data leaves via: Stripe API, email service
- Data stored in: PostgreSQL (EU region), S3 (EU region)
