module.exports = { eleventyComputed: { got: (data) => { data.refs[0].author.n += 1; return data.refs[0].author.n; }, two: (data) => { data.refs[0].author.n += 1; return data.got; } } };
