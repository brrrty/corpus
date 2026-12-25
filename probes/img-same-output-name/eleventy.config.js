// Two different images with one file name and a `filenameFormat` of name and width write
// one output path (brrrty/brrrty#999). Builds each case many times in child processes and
// records whose picture stayed.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
const sharp = require("sharp");

const RUNS = 30;
// [first page's image, second page's image] as source widths. The first is red, the second blue.
const CASES = { alike: [1200, 1200], close: [1300, 1200], firstBig: [4000, 1000], secondBig: [1000, 4000] };
const FILES = ["photo-650w.webp", "photo-650w.jpeg", "photo-960w.webp", "photo-960w.jpeg"];

async function source(file, width, rgb) {
  const height = Math.round(width * 0.75);
  const raw = Buffer.alloc(width * height * 3);
  let seed = width + rgb[0];
  for (let i = 0; i < raw.length; i++) {
    seed = (seed * 48271) % 2147483647;
    raw[i] = Math.min(255, rgb[i % 3] + (seed % 60));
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await sharp(raw, { raw: { width, height, channels: 3 } }).jpeg().toFile(file);
}

async function winner(file) {
  try {
    const { channels } = await sharp(file, { failOn: "error" }).stats();
    return channels[0].mean > channels[2].mean ? "first" : "second";
  } catch {
    return "broken";
  }
}

async function measure() {
  const report = [];
  for (const [name, [a, b]] of Object.entries(CASES)) {
    const src = `cases/${name}`;
    await source(`${src}/one/photo.jpg`, a, [190, 20, 20]);
    await source(`${src}/two/photo.jpg`, b, [20, 20, 190]);
    for (const [page, dir] of [["a", "one"], ["b", "two"]]) {
      fs.writeFileSync(`${src}/${page}.html`, `<img src="/${dir}/photo.jpg" alt="" sizes="100vw">\n`);
    }
    const tally = Object.fromEntries(FILES.map((f) => [f, {}]));
    for (let run = 0; run < RUNS; run++) {
      const out = `out/${name}`;
      fs.rmSync(out, { recursive: true, force: true });
      try {
        execFileSync(process.execPath, [process.argv[1]], { env: { ...process.env, PROBE_CASE: name }, stdio: "pipe" });
      } catch (e) {
        console.log(String(e.stdout), String(e.stderr));
        throw e;
      }
      for (const f of FILES) {
        const w = await winner(`${out}/img/${f}`);
        tally[f][w] = (tally[f][w] || 0) + 1;
      }
    }
    report.push(`${name} (${a} vs ${b}): ${JSON.stringify(tally)}`);
  }
  return report.join("\n") + "\n";
}

module.exports = async function (c) {
  const name = process.env.PROBE_CASE;
  if (!name) {
    const report = await measure();
    console.log(report);
    c.addGlobalData("report", report);
    return { dir: { input: "site" } };
  }
  c.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [650, 960],
    filenameFormat: (id, src, width, format) => `${path.parse(src).name}-${width}w.${format}`,
  });
  return { dir: { input: `cases/${name}`, output: `out/${name}` } };
};
