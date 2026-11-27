# [Project Name] — Environments

## Environment Files

- .env.example    → Template with all required variables (committed to git)
- .env            → Local development values (never commit)
- .env.test       → Test environment values

## Required Environment Variables

See .env.example for full list with descriptions.

## Environment Differences

| Setting           | Development          | Staging              | Production           |
|-------------------|----------------------|----------------------|----------------------|
| LOG_LEVEL           | debug                | info                 | warn                 |
| THROTTLE_LIMIT    | 100                  | 60                   | 30                   |
| JWT_EXPIRES_IN    | 1d                   | 15m                  | 15m                  |
| REFRESH_EXPIRES   | 30d                  | 7d                   | 7d                   |
| DB_SSL            | false                | true                 | true                 |
