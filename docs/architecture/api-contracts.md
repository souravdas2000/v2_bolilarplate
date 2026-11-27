# [Project Name] — API Contracts & Standards

## Base URL

- Development:  http://localhost:3001/api/v1
- Staging:      https://staging.hp2.com/api/v1
- Production:   https://api.hp2.com/api/v1

---

## Standard Response Format

All endpoints return this envelope (handled by response-transform.interceptor.ts):

### Success Response
```json
{
  "success": true,
  "data": { },
  "message": "Operation completed successfully"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "items": [],
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  },
  "message": "Records fetched successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "HP2_ERROR_CODE",
    "message": "Human readable message",
    "details": []
  },
  "message": "Operation failed"
}
```

---

## HTTP Status Codes

| Status | When to use                                   |
|--------|-----------------------------------------------|
| 200    | Successful GET, PATCH, DELETE                 |
| 201    | Successful POST (resource created)            |
| 400    | Validation error, bad request                 |
| 401    | Not authenticated                             |
| 403    | Authenticated but not authorized              |
| 404    | Resource not found                            |
| 409    | Conflict (duplicate, constraint violation)    |
| 422    | Business logic error (insufficient stock etc) |
| 429    | Rate limit exceeded                           |
| 500    | Unexpected server error                       |

---

## Pagination Query Params

All list endpoints accept:
```
GET /resource?page=1&limit=10&sortBy=createdAt&sortOrder=desc
```

---

## Authentication Headers

Protected endpoints require:
```
Authorization: Bearer [access_token]
```

Refresh endpoint requires:
```
Authorization: Bearer [refresh_token]
```

---

## Error Codes

See src/common/constants/error-codes.ts for full list.
Always use named constants, never hardcode error strings.
