import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "happy-dom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    // MUI transitions pull in react-transition-group via a directory import
    // that Node's ESM resolver rejects; inlining lets Vite transform it.
    server: {
      deps: {
        inline: [/@mui\//, "react-transition-group"],
      },
    },
  },
});
