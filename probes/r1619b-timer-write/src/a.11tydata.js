module.exports = { eleventyComputed: { got: async (d) => { await new Promise((r) => setTimeout(r, 5)); d.m.o.x = "new"; setTimeout(() => { d.m.o.x = "late"; }, 0); return 1; } } };
