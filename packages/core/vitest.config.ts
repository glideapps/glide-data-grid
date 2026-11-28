import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react()],
    test: {
        include: ["test/**/*.test.tsx", "test/**/*.test.ts"],
        environment: "jsdom",
        setupFiles: "vitest.setup.ts",
        // threads: false,
        // singleThread: true,
        watch: false,
        clearMocks: true,
        maxConcurrency: 8,
        coverage: {
            provider: "v8",
            reporter: ["text", "lcov"],
        },
        fakeTimers: {
            toFake: [
                "setTimeout",
                "clearTimeout",
                "setImmediate",
                "clearImmediate",
                "setInterval",
                "clearInterval",
                "Date",
                "performance",
                "requestAnimationFrame",
                "cancelAnimationFrame",
            ],
        },
        deps: {
            optimizer: {
                web: {
                    include: ["vitest-canvas-mock"],
                },
            },
        },
        environmentOptions: {
            jsdom: {
                resources: "usable",
            },
        },
    },
});
