import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://afiliados-blog-excel-para-quem-tem-pouco-tempo-3p6c.pages.dev',
	integrations: [sitemap()],
});