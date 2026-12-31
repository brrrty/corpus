module.exports = { eleventyComputed: { got: (data) => { data.refs[0].author.url = "new"; return 1; }, two: (data) => data.refs } };
