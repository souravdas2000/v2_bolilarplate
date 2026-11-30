import { PrismaClient, Role } from "@prisma/client";
import { hashPassword } from "../../src/common/utils/crypto.util";

export async function seedUsers(prisma: PrismaClient): Promise<void> {
  console.log("  👤  Seeding users...");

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

  const editorPassword = await hashPassword("Editor1234!");
  await prisma.user.upsert({
    where: { email: "editor@example.com" },
    update: {},
    create: {
      email: "editor@example.com",
      passwordHash: editorPassword,
      name: "Editor User",
      role: Role.EDITOR,
    },
  });

  console.log(`  ✅  Users seeded (admin id: ${admin.id})`);
}
