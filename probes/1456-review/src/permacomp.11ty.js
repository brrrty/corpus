module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, title: "own", eleventyComputed: { title: (d) => "F " + d.it,
    permalink: (d) => `/permacomp/${d.it}/${d.title.replace(" ", "")}-${({ ...d }).title === undefined}/` } }; }
  render(d) { return String(d.title); }
};
