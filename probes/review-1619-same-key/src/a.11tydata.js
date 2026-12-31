module.exports = { eleventyComputed: { refs: (data) => { data.refs[0].author.url = "new"; return data.refs; } } };
