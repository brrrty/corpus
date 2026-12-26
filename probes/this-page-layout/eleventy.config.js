// Which page's `this.page` does a shared JavaScript layout keep? Build many
// times and record the answer of each build.
const { execFileSync } = require("child_process");
const fs = require("fs");
module.exports = (c) => {
  c.addFilter("here", function () { return this.page.url; });
  c.on("eleventy.after", () => {
    if (process.env.PROBE_CHILD) return;
    const seen = {};
    for (let i = 0; i < 40; i++) {
      execFileSync("node", [process.argv[1], `--output=_runs/${i}`, "--quiet"], { env: { ...process.env, PROBE_CHILD: "1" } });
      const files = fs.readdirSync(`_runs/${i}`, { recursive: true }).filter((f) => f.endsWith(".html")).sort();
      const out = files.map((f) => `${f}:${fs.readFileSync(`_runs/${i}/${f}`, "utf8").match(/href="([^"]*)"/)?.[1]}`).join(" ");
      seen[out] = (seen[out] || 0) + 1;
    }
    fs.writeFileSync("_site/runs.txt", Object.entries(seen).map(([k, n]) => `${n}x ${k}`).join("\n") + "\n");
    console.log(fs.readFileSync("_site/runs.txt", "utf8"));
  });
  return { dir: { input: "src" } };
};
