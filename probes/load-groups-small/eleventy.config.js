// Runs itself 40 times and records the order getAll() gave each time.
const fs = require("fs");
const { execFileSync } = require("child_process");

module.exports = function (c) {
  for (const d of ["a", "a/sub", "b", "c"]) {
    fs.mkdirSync("src/" + d, { recursive: true });
    fs.writeFileSync(`src/${d}/${d.split("/").pop()}.11tydata.js`, "module.exports = {};\n");
    for (let i = 1; i <= 6; i++) {
      // Uneven sizes, so that reads finish out of order.
      const size = i === 1 ? 40000 : i === 3 ? 8000 : 200;
      fs.writeFileSync(`src/${d}/p${i}.md`, `---\ntitle: x\n---\n${"a ".repeat(size / 2)}\n`);
    }
  }
  c.addCollection("seen", (api) => {
    const paths = api.getAll().map((i) => i.inputPath);
    fs.appendFileSync("orders.log", JSON.stringify(paths) + "\n");
    return [];
  });
  if (!process.env.PROBE_CHILD) {
    c.on("eleventy.after", () => {
      for (let n = 0; n < 40; n++) {
        execFileSync(process.execPath, [process.argv[1]], { env: { ...process.env, PROBE_CHILD: "1" }, stdio: "ignore" });
      }
      const runs = fs.readFileSync("orders.log", "utf8").trim().split("\n").map(JSON.parse);
      const group = (p) => p.slice(0, p.lastIndexOf("/"));
      const within = {};
      for (const r of runs) {
        for (const p of r) {
          const g = group(p);
          (within[g] ||= new Set()).add(JSON.stringify(r.filter((q) => group(q) === g)));
        }
      }
      console.log("builds", runs.length, "orders", new Set(runs.map(JSON.stringify)).size);
      for (const [g, s] of Object.entries(within)) console.log(g, "distinct orders within:", s.size, [...s].map((x) => JSON.parse(x).map((p) => p.slice(-5, -3)).join("")).join(" "));
    });
  }
  return { dir: { input: "src" } };
};
