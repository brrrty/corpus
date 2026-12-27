module.exports = async () => { await new Promise((r) => setTimeout(r, 300)); return { tags: 'post', eleventyComputed: { t: async (d) => { await null; return d.page.fileSlug; } } }; };
