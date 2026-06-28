import express, { Express } from "express";
import config from "./config";

(async () => {
  const app: Express = express();

  app.listen(config.app.port, () => {
    console.log(`Start server on PORT: ${config.app.port}`);
  });
})();
