module.exports = (c) => {
  c.addCollection("a", (api) => {
    const p = api.getFilteredByTag("post")[0];
    p.data.bag.length = 3;
    p.data.pair[0] = "x";
    p.fn = () => 1;
    return [p];
  });
  c.on("eleventy.after", () => {
    const fs = require("fs"), path = require("path");
    let d = path.dirname(fs.realpathSync(process.argv[1]));
    while (!fs.existsSync(path.join(d, "node_modules/liquidjs"))) d = path.dirname(d);
    console.log("liquidjs " + JSON.parse(fs.readFileSync(path.join(d, "node_modules/liquidjs/package.json"))).version);
  });
  return { dir: { input: "src" } };
};
