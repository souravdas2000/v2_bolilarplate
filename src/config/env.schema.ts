import { z } from "zod";

export const envSchema = z.object({
  // Application
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().default(3000),
  APP_NAME: z.string().default("nest-api"),
  APP_VERSION: z.string().default("0.0.0"),

  // Database
  DATABASE_URL: z.string(),

  // JWT
  JWT_SECRET: z.string().default("top-secret-key-32-chars-long-minimum"),
  JWT_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_SECRET: z
    .string()
    .default("refresh-secret-key-32-chars-long-minimum"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  // Redis
  REDIS_URL: z.string().optional(),
  REDIS_HOST: z.string().optional(),
  REDIS_PORT: z.coerce.number().optional(),
  REDIS_USERNAME: z.string().optional(),
  REDIS_PASSWORD: z.string().optional(),
  REDIS_TTL: z.coerce.number().default(3600),

  // Stripe
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),

  // Email
  EMAIL_FROM: z.string().email().default("noreply@example.com"),
  RESEND_API_KEY: z.string().optional(),

  // AWS / S3
  AWS_REGION: z.string().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  S3_BUCKET_NAME: z.string().optional(),

  // Throttle
  THROTTLE_TTL: z.coerce.number().default(60000),
  THROTTLE_LIMIT: z.coerce.number().default(100),

  // Logging
  LOG_LEVEL: z
    .enum(["trace", "debug", "info", "warn", "error"])
    .default("info"),
  // Optional: also write JSON logs to this file (tailed by Fluent Bit).
  LOG_FILE: z.string().default(""),
  // Optional: activity (audit) log file, shipped to S3 by Fluent Bit. Empty = stdout.
  ACTIVITY_LOG_FILE: z.string().default(""),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function validate(config: Record<string, unknown>): EnvConfig {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    console.error(
      "❌  Invalid environment variables:",
      JSON.stringify(errors, null, 2),
    );
    throw new Error("Invalid environment variables — app will not start");
  }

  return result.data;
}
