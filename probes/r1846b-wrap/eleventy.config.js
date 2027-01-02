const fs = require("node:fs");
const path = require("node:path");
const log = (s) => fs.appendFileSync("order.log", s + "\n");
module.exports = (c) => {
  // The class that 11ty's command itself runs.
  const E = require(path.join(path.dirname(fs.realpathSync(process.argv[1])), "src/Eleventy.js"));
  const K = E.Eleventy || E.default || E;
  const write = K.prototype.write;
  K.prototype.write = async function (...a) { log("write"); return write.apply(this, a); };
  c.on("eleventy.before", () => { log("before"); });
  c.addGlobalData("made", () => { log("data"); return "m"; });
  return { dir: { input: "src" } };
};
