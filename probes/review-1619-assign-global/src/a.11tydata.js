module.exports = { eleventyComputed: { got: (data) => { data.refs[0].author = data.site.author; return 1; } } };
