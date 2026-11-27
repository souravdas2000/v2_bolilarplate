# [Project Name] — Third Party Services

## Stripe (Payments)

- Purpose: Payment processing
- Port interface: src/modules/payments/domain/ports/payment-gateway.port.ts
- Implementation: src/modules/payments/infrastructure/stripe/stripe.service.ts
- Webhook endpoint: POST /api/v1/payments/webhook
- Events handled: payment_intent.succeeded, payment_intent.payment_failed
- Env vars: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET

## AWS S3 (File Storage)

- Purpose: File and document storage
- Service: src/infrastructure/storage/storage.service.ts
- Env vars: AWS_ACCESS_KEY, AWS_SECRET_KEY, AWS_BUCKET_NAME, AWS_REGION

## Redis (Cache + Queue)

- Purpose: Caching and BullMQ job queues
- Services: src/infrastructure/cache/, src/infrastructure/queue/
- Env vars: REDIS_HOST, REDIS_PORT, REDIS_PASSWORD

## SMTP Email

- Purpose: Transactional emails
- Service: src/infrastructure/email/email.service.ts
- Env vars: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM
