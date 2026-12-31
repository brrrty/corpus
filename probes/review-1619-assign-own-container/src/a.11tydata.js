module.exports = { eleventyComputed: { got: (data) => { data.m.copy = data.refs; return 1; }, last: (data) => { data.refs[0].author.url = "new"; return data.got; } } };
