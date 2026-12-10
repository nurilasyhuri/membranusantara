import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'geoprimanusantara.com';
const KEY = '6a49a824005dce30f07c4743394beb15';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

function readSitemapUrls() {
  const distDir = path.join(projectRoot, 'dist');
  const xmlFiles = fs
    .readdirSync(distDir)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f));

  const urls = [];
  for (const file of xmlFiles) {
    const xml = fs.readFileSync(path.join(distDir, file), 'utf8');
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urls.push(match[1].trim());
    }
  }
  return [...new Set(urls)];
}

async function main() {
  const cliUrls = process.argv.slice(2).filter((u) => u.startsWith(`https://${HOST}/`));
  const urlList = cliUrls.length > 0 ? cliUrls : readSitemapUrls();

  if (urlList.length === 0) {
    console.error('No URLs found to submit to IndexNow.');
    process.exit(1);
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  const body = await res.text();
  console.log(`IndexNow submitted ${urlList.length} URL(s) -> HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
