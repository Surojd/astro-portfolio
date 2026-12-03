import { readdir, readFile, writeFile, unlink } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const singleSitemap = {
  name: 'single-sitemap',
  hooks: {
    async 'astro:build:done'({ dir }) {
      const destinationDir = fileURLToPath(dir);
      const files = await readdir(destinationDir);
      const sitemapFiles = files.filter((f) => /^sitemap-\d+\.xml$/.test(f));
      if (sitemapFiles.length === 0) return;

      let urlsetContent = '';
      for (const file of sitemapFiles.sort()) {
        const content = await readFile(resolve(destinationDir, file), 'utf8');
        const match = content.match(/<urlset[^>]*>([\s\S]*?)<\/urlset>/);
        if (match) {
          urlsetContent += match[1];
        }
      }

      if (!urlsetContent) return;

      const firstFileContent = await readFile(
        resolve(destinationDir, sitemapFiles[0]),
        'utf8'
      );
      const nsMatch = firstFileContent.match(/<urlset([^>]*)>/);
      // Filter out the default xmlns since we add it explicitly below
      const extraNs = nsMatch ? nsMatch[1].replace(/\s+xmlns="[^"]*"/, '') : '';
      const finalXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${extraNs}>\n${urlsetContent}</urlset>`;
      await writeFile(resolve(destinationDir, 'sitemap.xml'), finalXml, 'utf8');

      for (const file of [...sitemapFiles, 'sitemap-index.xml']) {
        try { await unlink(resolve(destinationDir, file)); } catch {}
      }
    },
  },
};

export default singleSitemap;
