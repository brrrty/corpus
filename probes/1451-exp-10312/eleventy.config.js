const fs = require("fs");
const path = require("path");
module.exports = function (c) {
  const { Liquid } = require("liquidjs");
  const opts = { extname: ".liquid", strictFilters: true };
  c.setLibrary("liquid", new Liquid(opts));
  const truthy = new Liquid({ ...opts, jsTruthy: true });
  c.addLiquidTag("jstruthy", () => ({
    render: () => truthy.parseAndRender(fs.readFileSync("body.txt", "utf8"), { d: require(path.resolve("_data/d.json")) }),
  }));
};
