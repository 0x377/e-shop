import { buildSchema } from "graphql";

const schema = buildSchema(`
  type Query {
    userGetById(id: String): String
  }
`);

export default schema;
