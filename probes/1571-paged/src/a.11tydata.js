module.exports = { eleventyComputed: { got: (data) => { const u = data.refs[0].author.url; data.refs[0].author.url = u + "+"; return u; } } };
