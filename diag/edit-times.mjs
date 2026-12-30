// Usage, in the site's folder: node edit-times.mjs <folder of programs> <out folder> <runs>
// Each run, each version in turn: a first build with no cache, then one after a line is added to a page.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [bins, out, runs] = [process.argv[2], process.argv[3], Number(process.argv[4])];
fs.mkdirSync(out, { recursive: true });
const found = [];
const look = (dir) => {
  const pages = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && e.name !== "node_modules" && !/^[._]/.test(e.name)) look(p);
    else if (e.isFile() && e.name.endsWith(".md") && /^---\r?\n/.test(fs.readFileSync(p, "utf8"))) pages.push(p);
  }
  if (dir !== "." && pages.length) found.push(pages);
};
look(".");
found.sort((a, b) => b.length - a.length);
const page = found[0][0];
const was = fs.readFileSync(page);
console.log("edits", page);
const versions = fs.readdirSync(bins).sort();
const cache = path.resolve(out, "../cache");
const build = (bin, log, trace) => {
  const env = { ...process.env, XDG_CACHE_HOME: cache, SOURCE_DATE_EPOCH: "1700000000" };
  if (trace) env.BRRRTY_JS_TRACE = "1";
  const started = performance.now();
  const r = spawnSync(path.join(bins, bin), ["build", "--output", path.resolve(out, "../site-out")], { env, encoding: "utf8", maxBuffer: 1 << 28 });
  const ms = Math.round(performance.now() - started);
  fs.writeFileSync(path.join(out, log), `${r.stdout}${r.stderr}\nexit=${r.status}\n`);
  return ms;
};
spawnSync(path.join(bins, versions.at(-1)), ["init", "--yes", "--dir", "."]);
const times = Object.fromEntries(versions.map((v) => [v, { first: [], edit: [], traced: [] }]));
for (let n = 0; n < runs; n++) {
  for (const v of versions) {
    for (const traced of [false, true]) {
      fs.rmSync(cache, { recursive: true, force: true });
      const first = build(v, `${v}-${n}-first${traced ? "-traced" : ""}.log`, traced);
      fs.writeFileSync(page, Buffer.concat([was, Buffer.from("\n\nOne more line.\n")]));
      const edit = build(v, `${v}-${n}-edit${traced ? "-traced" : ""}.log`, traced);
      fs.writeFileSync(page, was);
      if (traced) times[v].traced.push(edit);
      else (times[v].first.push(first), times[v].edit.push(edit));
    }
  }
}
const text = JSON.stringify(times, null, 1).replace(/\n\s+(\d+)/g, " $1");
fs.writeFileSync(path.join(out, "times.json"), text);
console.log(text);
