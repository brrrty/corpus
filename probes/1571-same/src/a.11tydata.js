module.exports = { eleventyComputed: { got: (data) => { const a = data.refs[0].author; a.url = "new"; return a; } } };
