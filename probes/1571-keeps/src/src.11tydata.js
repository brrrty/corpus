let k; module.exports = { eleventyComputed: { got: (data) => { if (data.refs) { k = data.refs[0].author; k.url = "new"; return 1; } if (k) k.url = "later"; return 2; } } };
