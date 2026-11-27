# API Service | Claude Code Instructions

## Project Overview
[Project Name] is [project description]. This is the API backend service built with NestJS,
following Domain-Driven Design (DDD) and Hexagonal Architecture.

> Full project context: .ai-context.md
> Architecture decisions: docs/architecture/architecture.md
> Tech stack: docs/architecture/tech-stack.md
> DB schema: docs/schema.md
> User roles: docs/user-roles.md
> Feature map: docs/feature-index.md
> API contracts: docs/architecture/api-contracts.md

---

## How to Start a Task

When developer gives a Task ID (e.g. task-auth-002):

1. Identify the feature from the task prefix (auth, users, payments etc.)
2. Read docs/features/[feature]/active-tasks/[task-id].md
3. Read docs/features/[feature]/overview.md for feature context
4. Read docs/architecture/architecture.md for layer responsibilities
5. Read docs/schema.md for relevant DB tables
6. Read docs/architecture/api-contracts.md for response format standards
7. Show a file plan (list every file to create/modify) before writing any code
8. Wait for developer confirmation
9. Generate all files following hexagonal layer rules below

---

## Hexagonal Architecture — Layer Rules

```
domain/entities/           → Pure class. No NestJS decorators. No Prisma imports.
domain/ports/              → Interface only. Defines contracts between layers.
domain/value-objects/      → Immutable. Contains validation. No framework dependency.
application/services/      → ALL business logic lives here. Inject ports not concretions.
application/dto/           → Zod schema + inferred TypeScript type. Input/output shapes.
application/listeners/     → Handle domain events. Call application services only.
infrastructure/            → Prisma, Stripe, Passport, Cron. Anything external/framework.
infrastructure/repositories/ → Implements port interface. Uses PrismaService directly.
infrastructure/guards/     → Module-specific NestJS guards (local-auth, jwt-refresh).
infrastructure/strategies/ → Passport strategies.
infrastructure/jobs/       → Cron jobs using @nestjs/schedule.
presentation/controllers/  → HTTP layer only. Call service. Return response. Zero logic.
```

### NEVER do these:
- NEVER put business logic in controllers
- NEVER import PrismaService into application/ or domain/ layers
- NEVER use @Cron or NestJS framework decorators inside domain/
- NEVER import infrastructure into domain/
- NEVER use concrete repository class in application/ (always use port interface)
- NEVER add new npm packages without architect approval

---

## Folder Structure Per Module

```
src/modules/[feature]/
├── domain/
│   ├── entities/[feature].entity.ts
│   ├── ports/
│   │   ├── [feature].repository.port.ts
│   │   └── [feature].service.port.ts
│   └── value-objects/
├── application/
│   ├── services/[feature].service.ts
│   ├── dto/
│   │   ├── create-[feature].dto.ts
│   │   ├── update-[feature].dto.ts
│   │   └── [feature]-response.dto.ts
│   └── listeners/
├── infrastructure/
│   ├── repositories/
│   │   ├── [feature].read.repository.ts
│   │   └── [feature].write.repository.ts
│   ├── guards/           (auth module only)
│   ├── strategies/       (auth module only)
│   └── jobs/             (scheduling module only)
├── presentation/
│   └── controllers/[feature].controller.ts
└── [feature].module.ts
```

---

## Approved Libraries

See docs/architecture/tech-stack.md for full approved list.
DO NOT add any library not listed there without architect approval.

---

## Code Standards

- TypeScript strict mode always on — no `any` types
- Every exported function must have JSDoc comment
- Max function length: 30 lines — split if longer
- No magic numbers — use named constants from common/constants/
- Validation: always use Zod in DTOs
- Errors: always use HP2ErrorHandler (common/filters/)
- Response format: always { success, data, message } via response-transform.interceptor
- Use existing utils in common/utils/ before writing new utility functions

---

## Read/Write Repository Rules

- Read repository:  find, findMany, count, exists, paginate — NO mutations
- Write repository: create, update, delete, upsert — NO unnecessary queries
- Both implement the same port interface
- Services inject the port interface, not the concrete class

---

## Git Standards

- Branch: feature/[task-id]-short-description
- Commit: [type]: short message (feat, fix, refactor, test, docs, chore)
- PR must have passing tests before requesting review
- No direct commits to main or develop
- Move task file from active-tasks/ to completed-tasks/ when PR is merged

---

## Skills Reference

| Task                  | Skill File                                 |
|-----------------------|--------------------------------------------|
| Create controller     | .claude/skills/controller-create-skill.md  |
| Create service        | .claude/skills/service-create-skill.md     |
| Create read repo      | .claude/skills/repository-read-skill.md    |
| Create write repo     | .claude/skills/repository-write-skill.md   |
| Create DTO            | .claude/skills/dto-create-skill.md         |
| Create entity         | .claude/skills/entity-create-skill.md      |
| Create port           | .claude/skills/port-create-skill.md        |
| Create module         | .claude/skills/module-create-skill.md      |
| Write unit tests      | .claude/skills/test-unit-skill.md          |
| Write e2e tests       | .claude/skills/test-e2e-skill.md           |

---

## Workflows Reference

| Operation              | Workflow File                            |
|------------------------|------------------------------------------|
| New feature end to end | docs/workflows/new-feature-setup.md      |
| Create controller      | docs/workflows/controller-create.md      |
| Create service         | docs/workflows/service-create.md         |
| Create repository      | docs/workflows/repository-create.md      |
| Create DTO             | docs/workflows/dto-create.md             |
| Create entity          | docs/workflows/entity-create.md          |
| Create port            | docs/workflows/port-create.md            |
| Create module          | docs/workflows/module-create.md          |
| Unit tests             | docs/workflows/test-unit-create.md       |
| E2E tests              | docs/workflows/test-e2e-create.md        |

---

## Compliance Requirements

# Uncomment whichever applies to this project:

# GDPR:
# - Read docs/compliance/gdpr/overview.md before any user data task
# - Run docs/compliance/gdpr/checklist.md before every PR
# - No PII in logs. No exceptions.

# HIPAA:
# - Read docs/compliance/hipaa/overview.md before any feature task
# - Call AuditLogService on every PHI read and write
# - Run docs/compliance/hipaa/checklist.md before every PR
# - No PHI in URLs, logs, or error messages. No exceptions.


## Current Sprint

Sprint: sprint-1
Active tasks:    docs/sprints/sprint-1/active/
Completed tasks: docs/sprints/sprint-1/completed/
Feature tasks:   docs/features/[feature]/active-tasks/
