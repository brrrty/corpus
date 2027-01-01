import fs from 'node:fs';
const f = 'plugins/css-pipeline.plugin.js';
let s = fs.readFileSync(f, 'utf8');
const needle = 'export async function transformCssBundle(content) {';
if (!s.includes(needle)) throw new Error('no needle');
s = s.replace(needle, needle + `
	(await import('node:fs')).appendFileSync(process.env.DUMP || '/tmp/dump1678.jsonl', JSON.stringify({ url: this.page && this.page.url, type: this.type, bucket: this.bucket, content }) + '\\n');`);
fs.writeFileSync(f, s);
