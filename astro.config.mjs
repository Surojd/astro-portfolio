import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import singleSitemap from './src/integrations/single-sitemap.ts';

import crittersSlim from 'astro-critters-slim';

export default defineConfig({
    integrations: [tailwind(), mdx(), icon({
        include: {
            mdi: ['*'],
            devicon: ['*'],
        },
		}), sitemap(), singleSitemap, crittersSlim()],
	site: 'https://surojd.com',
});
