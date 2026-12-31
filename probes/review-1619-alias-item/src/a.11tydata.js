module.exports = { eleventyComputed: { two: (data) => [data.refs[0]], got: (data) => { data.refs[0].author.url = "new"; return 1; } } };
