const t = (l) => l.map((p) => p.data.title).join();
const does = { rev: (d) => t(d.collections.post.reverse()), shows: (d) => t(d.collections.post),
  feed: (d) => d.collections.x.map((p) => p.content.trim()).join("|"), late: (d) => d.collections.post.reverse().map((p) => p.data.title + p.content.trim()).join() };
module.exports = (c) => { c.addTemplateFormats("tt"); c.addExtension("tt", { compile: (s) => does[s.trim()] }); return { dir: { input: "src" } }; };
