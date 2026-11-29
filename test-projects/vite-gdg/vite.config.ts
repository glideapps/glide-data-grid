/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: "build",
    },
    resolve: {
        // bootstrap-projects.sh symlinks node_modules/@glideapps/glide-data-grid to packages/core.
        // Resolve its imports from this project so there is a single copy of React.
        preserveSymlinks: true,
        dedupe: ["react", "react-dom"],
    },
    test: {
        environment: "jsdom",
        setupFiles: "./src/setupTests.ts",
        server: {
            deps: {
                inline: ["@glideapps/glide-data-grid"],
            },
        },
    },
});
