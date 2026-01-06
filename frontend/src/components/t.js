import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true,  // This makes the dev server accessible from outside (use --host if running via script)
    allowedHosts: 'all'  // Allows any host, including trycloudflare.com subdomains
  }
});