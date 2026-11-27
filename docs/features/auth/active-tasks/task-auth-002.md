# task-auth-002 | Refresh Token Endpoint

**Feature:** Auth
**Sprint:** sprint-1
**Status:** ACTIVE
**Assignee:** [developer name]

---

## Objective
Allow authenticated users to obtain a new access token using their refresh token.

## Endpoint
POST /api/v1/auth/refresh

## Auth
Requires: Bearer [refresh_token] in Authorization header
Guard: JwtRefreshGuard

## Request
No request body required.
Token is read from Authorization header by JwtRefreshStrategy.

## Response
```json
{
  "success": true,
  "data": {
    "accessToken": "jwt_access_token",
    "refreshToken": "new_rotated_refresh_token"
  },
  "message": "Token refreshed successfully"
}
```

## Business Logic
1. JwtRefreshStrategy validates the refresh token signature
2. Check token exists in refresh_tokens table and is not expired
3. Delete the old refresh token (rotation)
4. Issue new access token (15 min expiry)
5. Issue new refresh token (7 days expiry)
6. Save new refresh token to DB

## Error Cases
- 401: Invalid or expired refresh token
- 401: Token not found in DB (already revoked)

## Files to Create/Modify
- presentation/controllers/auth.controller.ts (add refresh endpoint)
- application/services/token.service.ts (add rotateToken method)
- infrastructure/strategies/jwt-refresh.strategy.ts (already exists, verify)
- infrastructure/guards/jwt-refresh.guard.ts (already exists, verify)

## Related Docs
- Feature overview: docs/features/auth/overview.md
- Schema: docs/schema.md#table-refresh_tokens
- API contracts: docs/architecture/api-contracts.md

## Acceptance Criteria
- [ ] Refresh token is rotated on every use
- [ ] Old token deleted from DB immediately
- [ ] New access token returned with correct expiry
- [ ] Returns 401 for invalid/expired/revoked tokens
- [ ] Unit tests written for TokenService.rotateToken()
- [ ] E2E test covers happy path and 401 cases
