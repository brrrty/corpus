module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, title: "own", other: "own", tags: ["posts"], eleventyComputed: {
    title: (d) => "F " + d.it,
    after: (d) => `${d.title}|${({ ...d }).title}|${Object.keys(d).includes("title")}`,
    other: "S {{ it }}",
    after2: (d) => `${d.other}|${({ ...d }).other}`,
  }, permalink: (d) => `/fn/${d.it}/` }; }
  render(data) { return `[${data.after}|${data.after2}]`; }
};
