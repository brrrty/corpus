module.exports = { eleventyComputed: { two: (data) => ({ in: data.refs }), got: (data) => { data.refs[0].author.url = "new"; return 1; } } };
