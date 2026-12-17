import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The React plugin enables the automatic JSX runtime, so JSX files do not
// need a global `React` variable just to render elements.
export default defineConfig({
  plugins: [react({ jsxRuntime: 'automatic' })],
  server: { host: '0.0.0.0' }
});
