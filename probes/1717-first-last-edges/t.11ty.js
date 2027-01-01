// Each line of cases.txt, rendered by each LiquidJS, for brrrty/brrrty#1717.
const fs = require("fs");
module.exports = class {
  data() { return { permalink: "out.txt" }; }
  async render() {
    const cases = fs.readFileSync("cases.txt", "utf8").trimEnd().split("\n");
    let out = "";
    for (const name of Object.keys(require("./package.json").dependencies)) {
      const m = require(name); const Liquid = m.Liquid || m.default || m;
      out += `== ${require("./node_modules/" + name + "/package.json").version}\n`;
      for (const c of cases) {
        try { out += (await new Liquid().parseAndRender(c, JSON.parse(fs.readFileSync("data.json", "utf8")))) + "\n"; }
        catch (err) { out += `${c.split(" ")[0]} ERR ${err.message.split("\n")[0]}\n`; }
      }
    }
    return out;
  }
};
