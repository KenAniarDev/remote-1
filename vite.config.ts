import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { dependencies } from "./package.json";
import path from "path";

export default defineConfig(({ mode }) => {
  return {
    build: {
      target: "chrome89",
    },
    base: "http://localhost:4175/",
    server: {
      port: 4175,
      cors: true,
      strictPort: true,
    },
    preview: {
      port: 4175,
      cors: true,
      strictPort: true,
    },
    plugins: [
      federation({
        filename: "remoteEntry.js",
        name: "remote",
        exposes: {
          "./NewPawn": "./src/modules/new-pawn-module.tsx",
        },
        shared: {
          react: {
            requiredVersion: dependencies.react,
            singleton: true,
          },
        },
        dts: false,
      }),
      react(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
