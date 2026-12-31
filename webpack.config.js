const path = require("path");

module.exports = (env, { mode }) => ({
  entry: "./frontend/esforza.jsx",
  output: {
    path: path.resolve(__dirname, "app/assets/builds"),
    filename: "bundle.js",
  },
  resolve: { extensions: [".js", ".jsx"] },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env",
              ["@babel/preset-react", { development: mode === "development" }],
            ],
          },
        },
      },
    ],
  },
  devtool: mode === "development" ? "inline-source-map" : false,
  performance: { maxAssetSize: 600000, maxEntrypointSize: 600000 },
});
