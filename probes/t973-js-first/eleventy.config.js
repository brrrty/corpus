// Runs itself 40 times and records what the collection came to each time.
const fs = require("fs");
const { execFileSync } = require("child_process");
module.exports = function (c) {
  if (!process.env.PROBE_CHILD) {
    c.on("eleventy.after", () => {
      const seen = {};
      const note = () => { const k = fs.readFileSync("_site/index.html", "utf8").trim(); seen[k] = (seen[k] || 0) + 1; };
      note();
      for (let n = 0; n < 40; n++) {
        execFileSync(process.execPath, [process.argv[1]], { env: { ...process.env, PROBE_CHILD: "1" }, stdio: "ignore" });
        note();
      }
      console.log("RESULTS", JSON.stringify(seen));
    });
  }
  c.addCollection("result", (api) => [...new Set(api.getAll().map((i) => i.data.topic).filter(Boolean))]);
  return { dir: { input: "src" } };
};
