module.exports = { eleventyComputed: { got: async (data) => { await null; data.refs[0].author.url = "new"; return 1; } } };
