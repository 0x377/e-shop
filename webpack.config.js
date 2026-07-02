const path = require("path");
const nodeExternals = require("webpack-node-externals");
const { fileURLToPath } = require("url");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

module.exports = {
  mode: "production",
  target: "node",

  entry: "./src/server.js",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "server.js",
    clean: true,
  },

  externals: [nodeExternals()],

  optimization: {
    minimize: false,
  },
};
