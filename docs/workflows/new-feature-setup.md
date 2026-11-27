# Workflow: Add New Feature End to End

Follow these steps in order when setting up a brand new feature module.

## Step 1 — Create folder structure
```
src/modules/[feature]/
├── domain/entities/
├── domain/ports/
├── domain/value-objects/
├── application/services/
├── application/dto/
├── application/listeners/
├── infrastructure/repositories/
├── presentation/controllers/
└── [feature].module.ts
```

## Step 2 — Create domain entity
- Follow: .claude/skills/entity-create-skill.md
- File: domain/entities/[feature].entity.ts

## Step 3 — Create port interfaces
- Follow: .claude/skills/port-create-skill.md
- Files: domain/ports/[feature].repository.port.ts
         domain/ports/[feature].service.port.ts

## Step 4 — Create DTOs
- Follow: .claude/skills/dto-create-skill.md
- Files: application/dto/create-[feature].dto.ts
         application/dto/update-[feature].dto.ts
         application/dto/[feature]-response.dto.ts

## Step 5 — Create read and write repositories
- Follow: .claude/skills/repository-read-skill.md
- Follow: .claude/skills/repository-write-skill.md
- Files: infrastructure/repositories/[feature].read.repository.ts
         infrastructure/repositories/[feature].write.repository.ts

## Step 6 — Create service
- Follow: .claude/skills/service-create-skill.md
- File: application/services/[feature].service.ts

## Step 7 — Create controller
- Follow: .claude/skills/controller-create-skill.md
- File: presentation/controllers/[feature].controller.ts

## Step 8 — Create and wire module
- Follow: .claude/skills/module-create-skill.md
- File: [feature].module.ts
- Register in: src/app.module.ts

## Step 9 — Create docs
- File: docs/features/[feature]/overview.md
- Add entry to: docs/feature-index.md

## Step 10 — Write tests
- Follow: .claude/skills/test-unit-skill.md
- Follow: .claude/skills/test-e2e-skill.md
