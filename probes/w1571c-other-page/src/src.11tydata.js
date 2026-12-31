module.exports = { eleventyComputed: { got: (d) => { for (const p of d.collections.post || []) p.data.s = globalThis.kept; return 1; } } };
