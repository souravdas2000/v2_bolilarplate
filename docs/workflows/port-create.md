# Workflow: Create Port Interface

## When to use
When defining a contract between application and infrastructure layers.

## Types of ports
- Repository port: defines read/write operations for a domain entity
- Service port: defines operations a service exposes
- Gateway port: defines external service operations (e.g. payment-gateway.port.ts)

## Rules
- Interface only — no implementation
- Lives in domain/ports/
- Use generic return types (Promise<Entity | null>)
- No framework imports

## Steps
1. Define the interface with all needed method signatures
2. Use domain entity types as parameters and return types
3. Split read and write concerns if needed
4. Follow .claude/skills/port-create-skill.md for pattern
