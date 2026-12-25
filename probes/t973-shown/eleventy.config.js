// Runs itself 40 times, with one data file or another slow to load, and records what each page
// that reads the unordered collection came to.
const fs = require("fs");
const { execFileSync } = require("child_process");
const site = { menu: "main" };
module.exports = function (c) {
  if (!process.env.PROBE_CHILD) {
    c.on("eleventy.after", () => {
      const seen = {};
      const note = () => {
        for (const page of ["listed", "sorted", "count", "js", "first"]) {
          const k = fs.readFileSync(`_site/${page}/index.html`, "utf8").trim();
          (seen[page] ??= {})[k] = (seen[page][k] || 0) + 1;
        }
      };
      note();
      for (let n = 0; n < 40; n++) {
        const slow = ["", "a", "b", "c"][n % 4];
        execFileSync(process.execPath, [process.argv[1]], { env: { ...process.env, PROBE_CHILD: "1", SLOW: slow }, stdio: "ignore" });
        note();
      }
      console.log("RESULTS", JSON.stringify(seen, null, 1));
    });
  }
  c.addFilter("byAt", (list) => [...list].sort((x, y) => x.data.nav.at - y.data.nav.at));
  c.addCollection("listed", (api) => api.getAll().filter((item) => { return item.data.nav && item.data.nav.in === site.menu; }));
  return { dir: { input: "src" } };
};
