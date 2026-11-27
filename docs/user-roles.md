# [Project Name] — User Roles & Permissions

## Roles

| Role    | Description                           |
|---------|---------------------------------------|
| USER    | Standard registered user              |
| ADMIN   | Platform administrator                |

## Permission Matrix

| Endpoint                    | USER  | ADMIN | Public |
|-----------------------------|-------|-------|--------|
| POST /auth/register         |       |       | ✓      |
| POST /auth/login            |       |       | ✓      |
| POST /auth/refresh          | ✓     | ✓     |        |
| POST /auth/logout           | ✓     | ✓     |        |
| GET  /users/me              | ✓     | ✓     |        |
| PATCH /users/me             | ✓     | ✓     |        |
| GET  /users                 |       | ✓     |        |
| DELETE /users/:id           |       | ✓     |        |
| POST /payments/intent       | ✓     | ✓     |        |
| GET  /payments              | ✓     | ✓     |        |
| GET  /webhooks              | ✓     | ✓     |        |
| POST /webhooks              | ✓     | ✓     |        |
| DELETE /webhooks/:id        | ✓     | ✓     |        |
| GET  /health                |       |       | ✓      |

## How Guards Work

Global guards (applied to all routes):
- JwtAuthGuard     → validates JWT token
- RolesGuard       → checks role from @Roles() decorator
- ThrottlerGuard   → rate limiting

Skip auth on public routes using @SkipAuth() decorator.
Assign role requirement using @Roles(Role.ADMIN) decorator.

## CASL Ability Rules

See src/policies/ability.factory.ts for CASL rules.
