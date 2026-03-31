// vite.config.ts
import { defineConfig } from "vite-plus";
import { geaPlugin } from "@geajs/vite-plugin";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    options: { typeAware: true, typeCheck: true },
    rules: {
      "unbound-method": "off",
      quotes: ["error", "double"],
      semi: ["error", "always"],
      indent: ["error", 2],
      "max-len": ["error", { code: 100 }],
      "prefer-destructuring": "error",
      "import/extensions": ["error", "always", { ignorePackages: true }],
    },
  },
  plugins: [geaPlugin()],
});