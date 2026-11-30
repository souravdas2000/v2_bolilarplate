import { PrismaClient, PaymentStatus } from "@prisma/client";

export async function seedPayments(prisma: PrismaClient): Promise<void> {
  console.log("  💳  Seeding payments...");

  const admin = await prisma.user.findUnique({
    where: { email: "admin@example.com" },
  });

  const member = await prisma.user.findUnique({
    where: { email: "member@example.com" },
  });

  if (!admin || !member) {
    console.warn(
      "  ⚠️   Users not found — run users seed first. Skipping payments.",
    );
    return;
  }

  await prisma.payment.createMany({
    skipDuplicates: true,
    data: [
      {
        userId: admin.id,
        amount: 9900,
        currency: "usd",
        status: PaymentStatus.SUCCEEDED,
        stripePaymentId: "pi_seed_admin_001",
        metadata: { plan: "pro" },
      },
      {
        userId: member.id,
        amount: 4900,
        currency: "usd",
        status: PaymentStatus.PENDING,
        stripePaymentId: "pi_seed_member_001",
        metadata: { plan: "basic" },
      },
      {
        userId: member.id,
        amount: 4900,
        currency: "usd",
        status: PaymentStatus.FAILED,
        stripePaymentId: "pi_seed_member_002",
        metadata: { plan: "basic", failReason: "card_declined" },
      },
    ],
  });

  console.log("  ✅  Payments seeded");
}
