module.exports = { eleventyComputed: { obj: { a: d => "same", b: d => Object.values(d.obj).join("+") } } };
