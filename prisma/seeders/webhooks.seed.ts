import { PrismaClient } from "@prisma/client";
import { randomBytes } from "crypto";

export async function seedWebhooks(prisma: PrismaClient): Promise<void> {
  console.log("  🪝  Seeding webhooks...");

  const admin = await prisma.user.findUnique({
    where: { email: "admin@example.com" },
  });

  if (!admin) {
    console.warn(
      "  ⚠️   Admin user not found — run users seed first. Skipping webhooks.",
    );
    return;
  }

  const existing = await prisma.webhookEndpoint.findFirst({
    where: { userId: admin.id, url: "https://example.com/webhook" },
  });

  if (!existing) {
    await prisma.webhookEndpoint.create({
      data: {
        userId: admin.id,
        url: "https://example.com/webhook",
        secret: randomBytes(32).toString("hex"),
        events: ["payment.succeeded", "payment.failed"],
        isActive: true,
      },
    });
  }

  console.log("  ✅  Webhooks seeded");
}
