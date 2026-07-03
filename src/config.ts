import "dotenv/config";

export default {
  app: {
    env: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 4000,
  },
  database: {
    path: process.env.DATABASE_PATH || "/tmp/e-shop.sqlite",
  },
};
