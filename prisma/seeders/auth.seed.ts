import { PrismaClient } from "@prisma/client";

// RefreshTokens are created at runtime by the auth flow.
// This seeder is a placeholder for any test/dev tokens needed locally.
export async function seedAuth(prisma: PrismaClient): Promise<void> {
  console.log("  🔑  Seeding auth (refresh tokens)...");

  // Clean up any expired tokens from previous seed runs
  await prisma.refreshToken.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  console.log("  ✅  Auth seeded (expired tokens cleared)");
}
