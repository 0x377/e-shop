import express, { Express } from "express";
import { graphqlHTTP } from "express-graphql";
import http from "http";
import config from "./config";
import schema from "./graphql/schema";
import resolvers from "./graphql/resolver";
import authRouter from "./routes/auth";

(async () => {
  const app: Express = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // healthz api is test server running normals ...
  app.use("/healthz", (req, res) => {
    return res.status(200).json({ success: true, message: "OK" });
  });

  // graphql: GraphQL API all fetures and function
  app.use(
    "/graphql",
    graphqlHTTP({
      schema,
      rootValue: resolvers,
      graphiql: config.app.env === "development",
    }),
  );

  // auth: REST API
  app.use("/auth", authRouter);

  // ws: REST API
  app.use("/ws", (req, res) =>
    res.status(200).json({ success: true, message: "OK" }),
  );

  // api: REST API
  app.use("/api", (req, res) =>
    res.status(200).json({ success: true, message: "OK" }),
  );

  if (config.app.env === "production") {
    const server = http.createServer(app);

    server.listen(config.app.port, () => {
      console.log(`Server running at http://localhost:${config.app.port}`);
    });
  } else {
    app.listen(config.app.port, () => {
      console.log(
        `Start server running at http://localhost:${config.app.port}`,
      );
    });
  }
})();
