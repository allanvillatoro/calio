import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': import.meta.dirname,
      'server-only': path.resolve(
        import.meta.dirname,
        'test/server-only.mock.ts',
      ),
    },
  },
  test: {
    environment: 'jsdom',
    // Let jsdom provide localStorage instead of Node's native Web Storage.
    execArgv: ['--no-experimental-webstorage'],
    globals: true,
    passWithNoTests: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules/**', '.next/**', 'dist/**', 'build/**'],
    coverage: {
      include: [
        'app/**/*.{ts,tsx}',
        'components/**/*.{ts,tsx}',
        'lib/**/*.{ts,tsx}',
        'proxy.ts',
      ],
      reporter: ['text', 'html'],
      thresholds: {
        statements: 84.4,
        branches: 83.8,
        functions: 81.57,
        lines: 84.72,
      },
      exclude: [
        '.next/**',
        '**/*.test.{ts,tsx}',
        'app/favicon.ico',
        'app/globals.css',
        'components/ui/**',
        'coverage/**',
        'drizzle/**',
        'lib/constants/**',
        'lib/interfaces/**',
        'lib/types.ts',
        'node_modules/**',
        'next-env.d.ts',
        'test/**',
        'vitest.config.mts',
        'vitest.setup.ts',
      ],
    },
  },
});
