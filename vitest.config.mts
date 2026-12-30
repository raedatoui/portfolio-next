import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Unit tests: `pnpm test`. Browser tests are in e2e/ and run in Docker: `pnpm stack:test`.
export default defineConfig({
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    // The Tailwind config is for Next; tests do not process styles.
    css: { postcss: {} },
    test: { environment: 'jsdom', include: ['test/**/*.test.{ts,tsx}'] },
});
