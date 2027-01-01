module.exports = function (c) {
  for (const s of ["zeta", "home", "about", "mid"]) c.addTemplate(`pages/${s}.md`, `# ${s}`, { title: s, tags: ["p"], layout: "l.njk" });
  c.addTemplate("cname.njk", "example.com", { permalink: "cname.txt", eleventyExcludeFromCollections: true });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
