# [Project Name] — Database Schema Reference

> Source of truth: prisma/schema.prisma
> This file provides human-readable descriptions for AI context.

---

## Tables Overview

| Table              | Description                                  | Module      |
|--------------------|----------------------------------------------|-------------|
| users              | Registered users of the platform             | users       |
| refresh_tokens     | JWT refresh tokens per user                  | auth        |
| payments           | Payment records linked to users              | payments    |
| webhook_endpoints  | Registered webhook URLs per user             | webhooks    |
| job_logs           | Cron job execution history                   | scheduling  |

---

## Table: users

| Column       | Type      | Constraints              | Description              |
|--------------|-----------|--------------------------|--------------------------|
| id           | UUID      | PK, default uuid()       | Unique user identifier   |
| email        | String    | UNIQUE, NOT NULL         | User email address       |
| password     | String    | NOT NULL                 | Bcrypt hashed password   |
| role         | Enum      | NOT NULL, default USER   | USER or ADMIN            |
| is_active    | Boolean   | NOT NULL, default true   | Soft delete flag         |
| created_at   | DateTime  | default now()            | Record creation time     |
| updated_at   | DateTime  | auto-update              | Last update time         |

Relations:
- users → refresh_tokens (one to many)
- users → payments (one to many)
- users → webhook_endpoints (one to many)

---

## Table: refresh_tokens

| Column       | Type      | Constraints         | Description                   |
|--------------|-----------|---------------------|-------------------------------|
| id           | UUID      | PK                  | Token identifier              |
| user_id      | UUID      | FK → users.id       | Owner of token                |
| token        | String    | UNIQUE, NOT NULL    | Hashed refresh token          |
| expires_at   | DateTime  | NOT NULL            | Expiry timestamp              |
| created_at   | DateTime  | default now()       | When token was issued         |

---

## Table: payments

| Column          | Type      | Constraints         | Description                  |
|-----------------|-----------|---------------------|------------------------------|
| id              | UUID      | PK                  | Payment identifier           |
| user_id         | UUID      | FK → users.id       | Who made payment             |
| stripe_id       | String    | UNIQUE              | Stripe PaymentIntent ID      |
| amount          | Int       | NOT NULL            | Amount in smallest currency  |
| currency        | String    | NOT NULL, default   | ISO currency code            |
| status          | Enum      | NOT NULL            | PENDING, SUCCESS, FAILED     |
| created_at      | DateTime  | default now()       | Payment initiated time       |

---

## Table: webhook_endpoints

| Column       | Type      | Constraints         | Description                   |
|--------------|-----------|---------------------|-------------------------------|
| id           | UUID      | PK                  | Endpoint identifier           |
| user_id      | UUID      | FK → users.id       | Owner of webhook              |
| url          | String    | NOT NULL            | Target URL                    |
| events       | String[]  | NOT NULL            | Events to subscribe to        |
| secret       | String    | NOT NULL            | Signing secret                |
| is_active    | Boolean   | default true        | Enable/disable endpoint       |
| created_at   | DateTime  | default now()       |                               |

---

## Table: job_logs

| Column       | Type      | Constraints         | Description                   |
|--------------|-----------|---------------------|-------------------------------|
| id           | UUID      | PK                  | Log entry identifier          |
| job_name     | String    | NOT NULL            | Name of the cron job          |
| status       | Enum      | NOT NULL            | SUCCESS, FAILED, RUNNING      |
| started_at   | DateTime  | NOT NULL            | Job start time                |
| ended_at     | DateTime  | nullable            | Job end time                  |
| error        | String    | nullable            | Error message if failed       |
