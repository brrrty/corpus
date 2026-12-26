const t = (l) => l.map((p) => p.data.title).join();
const does = { adds: (d) => String(d.collections.post.push(d.collections.post[0])), shows: (d) => t(d.collections.post) };
module.exports = (c) => { c.addTemplateFormats("tt"); c.addFilter("titles", t);
  c.addExtension("tt", { compile: (s) => does[s.trim()] }); return { dir: { input: "src" } }; };
