import "dotenv/config";

export default {
  app: {
    env: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 4000,
    typeapi: process.env.TYPE_API || "REST",
  },
};
