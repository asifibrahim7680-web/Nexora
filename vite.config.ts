import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const rootDir = import.meta.dirname;
  return {
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-public-supabase-config-dev',
        apply: 'serve',
        transformIndexHtml(html) {
          const publicUrl =
            [
              process.env.VITE_SUPABASE_URL,
              process.env.NEXT_PUBLIC_SUPABASE_URL,
              process.env.SUPABASE_URL,
            ]
              .map((v) => (v || '').trim())
              .find((v) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(v)) || '';
          const rawKey =
            [
              process.env.VITE_SUPABASE_ANON_KEY,
              process.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
              process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
              process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
            ]
              .map((v) => (v || '').trim())
              .find((v) => v.length > 0 && !/^https?:\/\//i.test(v)) || '';
          const serialized = JSON.stringify({
            supabaseUrl: publicUrl,
            supabasePublishableKey: rawKey,
          }).replace(/</g, '\\u003c');
          return html.replace(
            '</head>',
            `<script>window.__NEXORA_PUBLIC_ENV__=${serialized};</script></head>`
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
