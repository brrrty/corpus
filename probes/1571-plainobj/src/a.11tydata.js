module.exports = { eleventyComputed: { got: (data) => { data.meta.url = "new"; return 1; } } };
