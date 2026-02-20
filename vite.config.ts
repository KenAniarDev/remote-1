import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { dependencies } from "./package.json";
import path from "path";

const mfConfig = {
  name: "remote1",
  filename: "remoteEntry.js",
  manifest: true,
  exposes: {
    "./NewPawn": "./src/modules/new-pawn-module.tsx",
  },
  shared: {
    react: {
      requiredVersion: dependencies.react,
      singleton: true,
    },
  },
  dts: {
    generateTypes: true, // generate types for consumers
    remoteTypeUrls: {
      remote: "http://localhost:4174", // ← hardcode correct URLs
      remote1: "http://localhost:4175",
    },
  },
  getPublicPath: 'return "http://localhost:4175/"',
};

export default defineConfig(() => {
  return {
    build: {
      target: "chrome89",
    },
    base: "http://localhost:4175/",
    server: {
      host: "localhost", // ← add this
      port: 4175,
      cors: true,
      strictPort: true,
    },
    preview: {
      host: "localhost", // ← add this
      port: 4175,
      cors: true,
      strictPort: true,
    },
    plugins: [
      federation(mfConfig), // ← shared config object
      react(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
