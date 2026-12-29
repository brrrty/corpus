module.exports = { eleventyComputed: { t: async d => { await new Promise(r => setTimeout(r, d.it === "p" ? 0 : 40)); return "t" + Object.values(d.obj).join("+"); }, obj: { a: "same" } } };
