module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, layout: "l.njk", title: "own", eleventyComputed: { title: (d) => "F " + d.it, seen: (d) => "S " + d.title }, permalink: (d) => `/fn/${d.it}/` }; }
  render(data) { return `[${data.title}|${({ ...data }).title}|${data.seen}]`; }
};
