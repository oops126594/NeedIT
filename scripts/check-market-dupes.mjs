import fs from 'node:fs';

const content = fs.readFileSync('src/lib/commercial-marketplace-catalog.ts', 'utf8');
const ids = ['prod-bc-01', 'prod-cl-05', 'prod-cf-01', 'prod-hk-02', 'prod-gm-01', 'prod-gm-05', 'prod-pt-02', 'prod-sw-02', 'prod-wl-01', 'prod-wl-02'];

for (const id of ids) {
  const regex = new RegExp('id:\\s*"' + id + '"[\\s\\S]*?name_en:\\s*"([^"]+)"[\\s\\S]*?name_ar:\\s*"([^"]+)"');
  const m = content.match(regex);
  if (m) console.log(id, ':', m[1], '/', m[2]);
}
