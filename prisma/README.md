# Prisma Schema & Seeders

This folder is organized by module for scalability and maintainability.

## Structure

```
prisma/
├── schema/                     # Module-specific schemas (not currently used, see note below)
│   ├── base.prisma            # Generator, datasource, and shared enums
│   ├── users.prisma           # User model
│   ├── auth.prisma            # RefreshToken model
│   ├── payments.prisma        # Payment model
│   └── webhooks.prisma        # WebhookEndpoint, WebhookDeliveryLog models
├── seeders/                   # Module-specific seed scripts
│   ├── users.seed.ts          # Seed users (admin, member, editor)
│   ├── auth.seed.ts           # Clean up expired tokens
│   ├── payments.seed.ts       # Seed sample payments
│   └── webhooks.seed.ts       # Seed sample webhook endpoints
├── migrations/                # Prisma migrations (auto-generated)
├── schema.prisma              # Main schema file (imports all modules)
└── seed.ts                    # Main seed orchestrator
```

## Schema Organization

**Current Implementation:**  
All models are defined in `prisma/schema.prisma` for compatibility with Prisma v7.6.0.

**Future Structure:**  
Once the `prismaSchemaFolder` preview feature is stable, models can be split into individual files inside `schema/`:
- `schema/base.prisma` → generator, datasource, shared enums
- `schema/users.prisma` → User model
- `schema/auth.prisma` → RefreshToken model
- `schema/payments.prisma` → Payment model
- `schema/webhooks.prisma` → WebhookEndpoint + WebhookDeliveryLog models

To migrate to multi-file schema when ready:
1. Enable `previewFeatures = ["prismaSchemaFolder"]` in `schema.prisma`
2. Move each model block into its own schema file
3. Run `prisma generate` to validate

## Seeders

Each module has its own seeder in `seeders/<module>.seed.ts`.

**Run all seeders:**
```bash
npm run prisma:seed
```

**Seeding order** (defined in `seed.ts`):
1. `users.seed.ts` — creates base users (admin, member, editor)
2. `auth.seed.ts` — clears expired tokens
3. `payments.seed.ts` — creates sample payment records
4. `webhooks.seed.ts` — creates sample webhook endpoints

## Adding a New Module

1. **Define the model** in `schema.prisma`:
   ```prisma
   model YourModel {
     id        String   @id @default(uuid())
     // fields...
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt

     @@map("your_models")
   }
   ```

2. **Create the seeder** in `seeders/your-module.seed.ts`:
   ```typescript
   import { PrismaClient } from "@prisma/client";

   export async function seedYourModule(prisma: PrismaClient): Promise<void> {
     console.log("  🔧  Seeding your-module...");
     // seed logic here
     console.log("  ✅  Your-module seeded");
   }
   ```

3. **Register the seeder** in `seed.ts`:
   ```typescript
   import { seedYourModule } from "./seeders/your-module.seed";
   // ...
   await seedYourModule(prisma);
   ```

4. **Generate migration:**
   ```bash
   npm run generate:migration your_module_init
   ```

## Commands

| Command | Description |
|---------|-------------|
| `npm run prisma:generate` | Generate Prisma Client from schema |
| `npm run prisma:migrate` | Create and apply a new migration (dev) |
| `npm run generate:migration <name>` | Create a new migration with a custom name |
| `npm run migration:run` | Apply pending migrations (production) |
| `npm run prisma:seed` | Run all seeders |

## Notes

- **Relations:** Models reference each other via foreign keys. Update both sides when modifying relations.
- **Enums:** Shared enums (`Role`, `PaymentStatus`, `NotificationChannel`) are defined at the top of `schema.prisma`.
- **Seed dependencies:** Seeders that reference users (payments, webhooks) check if users exist first. Run `users.seed.ts` before dependent seeders.
