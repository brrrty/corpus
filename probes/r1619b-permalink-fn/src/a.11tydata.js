module.exports = { eleventyComputed: { permalink: (d) => { d.m.o.x = "new"; return "/p/" + d.m.o.x + "/"; } } };
