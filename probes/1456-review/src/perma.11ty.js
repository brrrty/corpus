const see = require("../see.js");
let n = {};
module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, title: "own", eleventyComputed: { title: (d) => "F " + d.it },
    permalink: (d) => `/perma/${d.it}/${Object.keys(d).includes("title")}-${({ ...d }).title === undefined}/` }; }
  render(d) { return see(d) + "\n" + this.ctxkeys(); }
};
