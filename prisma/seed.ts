import { PrismaClient, Role } from "@prisma/client";
import { hashPassword } from "../src/common/utils/crypto.util";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱  Seeding database...");

  // Admin user
  const adminPassword = await hashPassword("Admin1234!");
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      passwordHash: adminPassword,
      name: "Admin User",
      role: Role.ADMIN,
    },
  });

  // Regular member
  const memberPassword = await hashPassword("Member1234!");
  await prisma.user.upsert({
    where: { email: "member@example.com" },
    update: {},
    create: {
      email: "member@example.com",
      passwordHash: memberPassword,
      name: "Regular Member",
      role: Role.MEMBER,
    },
  });

  console.log("✅  Seeded:", { admin });
}

main()
  .catch((e) => {
    console.error("❌  Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
