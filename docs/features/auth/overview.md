# Auth Feature Overview

## Responsibility
Handles user registration, login, logout, JWT token issuance,
refresh token rotation, and token revocation.

## Key Business Rules
- Passwords must be bcrypt hashed before storage
- Access token expires in 15 minutes (production)
- Refresh token rotates on every use
- Revoked tokens must be deleted from DB immediately
- Max 5 active refresh tokens per user (revoke oldest if exceeded)

## Domain Entities
- RefreshToken (domain/entities/refresh-token.entity.ts)

## Ports
- token.repository.port.ts  → read/write refresh tokens
- auth.service.port.ts      → auth operations interface

## Infrastructure
- LocalStrategy    → validates email/password on login
- JwtStrategy      → validates access token on protected routes
- JwtRefreshStrategy → validates refresh token on /auth/refresh
- Guards: local-auth.guard.ts, jwt-refresh.guard.ts

## Endpoints
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/refresh
- POST /api/v1/auth/logout

## Related Schema Tables
- users (see docs/schema.md#table-users)
- refresh_tokens (see docs/schema.md#table-refresh_tokens)

## Events Emitted
- user-created.event.ts → on successful registration
