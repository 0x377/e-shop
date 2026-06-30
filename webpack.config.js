const path = require("path");
const nodeExternals = require("webpack-node-externals");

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
