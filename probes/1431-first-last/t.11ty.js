module.exports = class {
  data() { return { permalink: "out.txt" }; }
  async render() {
    const data = { s: "just text", e: "", n: 42, list: [1, 2], o: { length: 2, 0: "a", 1: "b" }, p: { a: 1 } };
    const tpl = "text {% assign t = 'just text' %}s[{{ s | first }}][{{ s | last }}] lit[{{ 'xy' | first }}][{{ 'xy' | last }}] e[{{ e | first }}][{{ e | last }}] n[{{ n | first }}][{{ n | last }}] list[{{ list | first }}][{{ list | last }}] o[{{ o | first }}][{{ o | last }}] p[{{ p | first }}][{{ p | last }}] dot[{{ s.first }}][{{ s.last }}]";
    let out = "";
    for (const name of ["l6", "l84", "l85", "l9", "l1019", "l1020"]) {
      try {
        const m = require(name);
        const Liquid = m.Liquid || m.default || m;
        out += `${name} ${require(name + "/package.json").version} ${await new Liquid().parseAndRender(tpl, data)}\n`;
      } catch (err) { out += `${name} ERR ${err.message}\n`; }
    }
    return out;
  }
};
