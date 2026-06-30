import express, { Express } from "express";
import { graphqlHTTP } from "express-graphql";
import http from "http";
import config from "./config";
import schema from "./graphql/schema";
import resolvers from "./graphql/resolver";

(async () => {
  const app: Express = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Choose type of api GraphQL & REST
  if (config.app.typeapi === "GraphQL") {
    app.use(
      "/graphql",
      graphqlHTTP({ schema, rootValue: resolvers, graphiql: true }),
    );
  } else {
    app.use("/test", (req, res) =>
      res.status(200).json({ success: true, message: "OK" }),
    );
  }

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
