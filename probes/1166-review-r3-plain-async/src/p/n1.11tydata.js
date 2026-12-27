module.exports = { eleventyComputed: { x: async (d) => { await new Promise((r) => setTimeout(r, 20)); return d.title + "!"; } } };
