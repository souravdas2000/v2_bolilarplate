# Workflow: Create Domain Entity

## When to use
When adding a new domain entity to represent a business concept.

## Rules
- Pure TypeScript class — no NestJS decorators
- No Prisma imports
- No framework dependencies
- Can contain business logic methods (validate, calculate etc.)
- Properties should reflect business language, not DB column names

## Steps
1. Define properties with TypeScript types
2. Add constructor with required fields
3. Add business logic methods if needed
4. Add static factory method create() for controlled instantiation
5. Follow .claude/skills/entity-create-skill.md for pattern
