module.exports = { eleventyComputed: { m: { got: (data) => { data.m.in.url = "new"; return data.m.in.url; } } } };
