module.exports = { eleventyComputed: { two: (data) => { const x = data.refs; return x; }, got: (data) => { data.refs[0].author.url = "new"; return 1; } } };
