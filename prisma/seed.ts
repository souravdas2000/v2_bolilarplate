import { PrismaClient } from "@prisma/client";
import { seedUsers } from "./seeders/users.seed";
import { seedAuth } from "./seeders/auth.seed";
import { seedPayments } from "./seeders/payments.seed";
import { seedWebhooks } from "./seeders/webhooks.seed";

const prisma = new PrismaClient();

async function main() {
  console.log("\n🌱 Seeding database...\n");

  // Order matters — seeders that depend on users must run after seedUsers.
  await seedUsers(prisma);
  await seedAuth(prisma);
  await seedPayments(prisma);
  await seedWebhooks(prisma);

  console.log("\n All seeders completed successfully.\n");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
