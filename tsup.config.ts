import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  minify: false,
  external: ["effect"],

  target: "es2022",
  platform: "neutral",

  banner: {
    js: "/* @tesserakit/client */",
  },

  onSuccess: async () => {
    console.log("Build completed successfully!");
  },
});
