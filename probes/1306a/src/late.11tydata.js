module.exports = { eleventyComputed: { arr: (d) => (d.collections.all.length > 900 ? [] : d.arr) } };
