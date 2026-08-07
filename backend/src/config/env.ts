import "dotenv/config";

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "changeme",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
  paymentGateway: {
    apiKey: process.env.PAYMENT_GATEWAY_API_KEY ?? "",
    webhookSecret: process.env.PAYMENT_GATEWAY_WEBHOOK_SECRET ?? "",
  },
  shippingProvider: {
    apiKey: process.env.SHIPPING_PROVIDER_API_KEY ?? "",
    baseUrl: process.env.SHIPPING_PROVIDER_BASE_URL ?? "",
  },
  supabase: {
    url: process.env.SUPABASE_URL ?? "",
    key: process.env.SUPABASE_ANON_KEY ?? "",
  },
};
