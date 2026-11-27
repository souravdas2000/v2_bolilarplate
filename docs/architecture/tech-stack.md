# [Project Name] — Approved Tech Stack

> DO NOT add any library not listed here without architect approval.
> Adding unapproved libraries will fail code review.

---

## Runtime & Framework

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Runtime         | Node.js              | 20.x LTS |                                |
| Framework       | NestJS               | 10.x     | Core framework                 |
| Language        | TypeScript           | 5.x      | Strict mode always on          |

## Database

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| ORM             | Prisma               | 5.x      | Schema at prisma/schema.prisma |
| Database        | PostgreSQL            | 15.x     |                                |
| Migrations      | Prisma Migrate       | —        | Never edit migration files     |

## Validation & Serialization

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Validation      | Zod                  | 3.x      | Use in all DTOs                |
| Class transform | class-transformer    | 0.5.x    | For @Exclude/@Expose           |

## Authentication

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Auth            | @nestjs/passport     | 10.x     |                                |
| JWT             | jsonwebtoken         | 9.x      |                                |
| Password hash   | bcrypt               | 5.x      |                                |

## Caching & Queues

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Cache           | ioredis              | 5.x      | Redis client                   |
| Cache module    | @nestjs/cache-manager| 2.x      |                                |
| Queue           | BullMQ               | 4.x      |                                |

## Payments

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Payments        | stripe               | 14.x     | Via payment-gateway.port.ts    |

## Testing

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Unit tests      | Jest                 | 29.x     |                                |
| E2E tests       | Supertest            | 6.x      |                                |
| Mocks           | jest-mock-extended   | 3.x      |                                |

## Dev Tools

| Purpose         | Library              | Version  | Notes                          |
|-----------------|----------------------|----------|--------------------------------|
| Linting         | ESLint               | 9.x      | Config at eslint.config.mjs    |
| Formatting      | Prettier             | 3.x      | Config at .prettierrc          |
| Scheduling      | @nestjs/schedule     | 4.x      | Cron jobs only                 |
| Storage         | AWS S3 SDK           | 3.x      | Via storage.service.ts         |
| Email           | Nodemailer           | 6.x      | Via email.service.ts           |
