import { EnvConfig } from "./env.schema";

export default (): Record<string, unknown> => {
  const env = process.env as unknown as EnvConfig;

  return {
    app: {
      name: env.APP_NAME,
      version: env.APP_VERSION,
      env: env.NODE_ENV,
      port: env.PORT,
    },
    db: {
      url: env.DATABASE_URL,
    },
    jwt: {
      secret: env.JWT_SECRET,
      expiresIn: env.JWT_EXPIRES_IN,
      refreshSecret: env.JWT_REFRESH_SECRET,
      refreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN,
    },
    redis: {
      url: env.REDIS_URL,
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      username: env.REDIS_USERNAME,
      password: env.REDIS_PASSWORD,
      ttl: env.REDIS_TTL,
    },
    stripe: {
      secretKey: env.STRIPE_SECRET_KEY,
      webhookSecret: env.STRIPE_WEBHOOK_SECRET,
    },
    email: {
      from: env.EMAIL_FROM,
      resendApiKey: env.RESEND_API_KEY,
    },
    aws: {
      region: env.AWS_REGION,
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
      s3Bucket: env.S3_BUCKET_NAME,
    },
    throttle: {
      ttl: env.THROTTLE_TTL,
      limit: env.THROTTLE_LIMIT,
    },
    log: {
      level: env.LOG_LEVEL,
      file: env.LOG_FILE ?? "",
    },
    activityLog: {
      file: env.ACTIVITY_LOG_FILE ?? "",
    },
  };
};
