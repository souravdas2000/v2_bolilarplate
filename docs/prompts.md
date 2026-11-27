# [Project Name] — Standard Developer Prompts

Copy-paste these prompts directly into Claude Code.
Do not write arbitrary prompts — use these for consistent output.

---

## 1. Start a Task

```
task-auth-002
```
Just paste the task ID. Claude reads CLAUDE.md and finds the task file automatically.

---

## 2. Code Review

```
Review my changes in [filename] against our CLAUDE.md standards.
Check: hexagonal layer violations, validation, error handling, test coverage,
response format, and any direct Prisma usage in wrong layers.
```

---

## 3. Add Field to Existing Feature

```
Add field [fieldname] of type [type] to the [Model] model.
Update: prisma schema, migration, entity, read repository, write repository,
response DTO, and any relevant service methods.
```

---

## 4. Write Tests for Existing File

```
Write complete tests for [service/controller name] at [filepath].
Cover: happy path, validation errors, not found case, unauthorized case,
and all edge cases mentioned in the task doc.
Follow .claude/skills/test-unit-skill.md pattern.
```

---

## 5. Debug an Error

```
I am getting this error: [paste full error + stack trace]
Relevant file: [filepath]
Check against our hexagonal architecture rules and identify the root cause.
```

---

## 6. Add New Feature (Full Setup)

```
Set up a new feature called [feature-name].
Follow docs/workflows/new-feature-setup.md exactly.
Feature overview: docs/features/[feature]/overview.md
```

---

## 7. Refactor to Hexagonal

```
Refactor [filepath] to strictly follow our hexagonal architecture rules in CLAUDE.md.
Identify any layer violations and fix them.
Show me the changes before applying.
```

---

## 8. Generate API Docs Comment

```
Add Swagger/OpenAPI decorators to [controller filepath].
Use existing decorators from common/decorators/ where applicable.
Document all endpoints, request body, responses, and error cases.
```

---

## 9. Create Migration

```
Generate a Prisma migration for [describe the schema change].
Migration name: [descriptive-name]
Show the migration SQL before running it.
```

---

## 10. Move Task to Completed

```
Task [task-id] is merged.
Move docs/features/[feature]/active-tasks/[task-id].md
to docs/features/[feature]/completed-tasks/[task-id].md
Update the task status to COMPLETED and add completed date.
```
