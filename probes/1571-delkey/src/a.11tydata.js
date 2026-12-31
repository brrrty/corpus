module.exports = { eleventyComputed: { got: (data) => { delete data.refs[0].author.url; data.refs[0].author.n = [1, { d: 2 }]; return 1; } } };
