import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "student-companion",
    compatibilityDate: "2026-12-04",
    entrypoint: "@tanstack/react-start/server-entry",
  },
});
