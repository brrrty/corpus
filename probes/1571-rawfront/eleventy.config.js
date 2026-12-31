module.exports = (c) => { c.addCollection("seen", (api) => api.getFilteredByTag("post").map((p) => String(p.template.frontMatter.data.refs[0].author.url))); return { dir: { input: "src" } }; };
