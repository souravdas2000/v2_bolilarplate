# Workflow: Create Service

## When to use
When adding a new application service or adding methods to existing service.

## Steps
1. Identify which port interface this service implements
2. Inject port interfaces in constructor (never concrete classes)
3. Each method = one use case
4. No Prisma, no HTTP, no framework decorators except @Injectable
5. Emit domain events via EventBusService for cross-module communication
6. Follow .claude/skills/service-create-skill.md for exact code pattern

## Checklist before submitting PR
- [ ] No PrismaService import
- [ ] No HTTP-related imports
- [ ] All methods have JSDoc
- [ ] Business logic is here, not in controller
- [ ] Unit tests written
