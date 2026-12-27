import { mdsvex } from 'mdsvex';
import { external_links } from '@mdsvex/plugin-external-links';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig, type Plugin } from 'vite';

const require = createRequire(import.meta.url);

/** Icon names this site renders via `@iconify/svelte`. Keep in sync with `<Icon icon>` usages. */
const usedIcons: Record<string, readonly string[]> = {
  carbon: ['sun', 'moon', 'string-text'],
  'fa6-solid': [
    'share',
    'xmark',
    'bars',
    'chevron-up',
    'envelope',
    'rss',
    'check',
    'compass-drafting',
    'clipboard-list',
    'person-chalkboard',
    'universal-access',
  ],
  'fa6-brands': [
    'facebook',
    'linkedin',
    'twitter',
    'reddit',
    'pinterest',
    'github',
  ],
  'fa6-regular': ['clock'],
  feather: ['chevron-left', 'chevron-right', 'external-link'],
};

const VIRTUAL_ID = 'virtual:iconify-collections';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;

function iconifySubsetPlugin(): Plugin {
  return {
    name: 'iconify-subset',
    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) {
        return;
      }

      const collections = Object.entries(usedIcons).map(([prefix, names]) => {
        const jsonPath = require.resolve(`@iconify-json/${prefix}/icons.json`);
        this.addWatchFile(jsonPath);

        const collection = JSON.parse(readFileSync(jsonPath, 'utf8')) as {
          prefix: string;
          width?: number;
          height?: number;
          icons: Record<string, unknown>;
        };

        const icons: Record<string, unknown> = {};
        for (const name of names) {
          const icon = collection.icons[name];
          if (!icon) {
            throw new Error(
              `Icon ${prefix}:${name} not found in @iconify-json/${prefix}`,
            );
          }
          icons[name] = icon;
        }

        return {
          prefix: collection.prefix,
          width: collection.width,
          height: collection.height,
          icons,
        };
      });

      return `export default ${JSON.stringify(collections)};`;
    },
  };
}

export default defineConfig({
  plugins: [
    iconifySubsetPlugin(),
    tailwindcss(),
    enhancedImages(),
    mdsvex({
      extensions: ['.svx'],
      smart_punctuation: true,
      plugins: [external_links({ rel: ['nofollow'] })],
    }),
    sveltekit({
      preprocess: [vitePreprocess()],
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        fallback: undefined,
        precompress: false,
        strict: true,
      }),
      version: { pollInterval: 0 },
    }),
  ],
  // Served at https://local.taocode.com by the Caddy in ../okchore/dev/Caddyfile.
  server: {
    host: '127.0.0.1',
    port: 5115,
    strictPort: true,
    allowedHosts: ['local.taocode.com'],
  },
});
