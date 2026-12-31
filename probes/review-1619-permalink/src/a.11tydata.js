module.exports = { eleventyComputed: { permalink: (data) => { data.refs[0].author.url = "new"; return "/x/" + data.refs[0].author.url + "/"; } } };
