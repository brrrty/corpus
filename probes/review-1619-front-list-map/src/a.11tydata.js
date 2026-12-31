module.exports = { eleventyComputed: { got: (data) => { data.m.k = "new"; return 1; }, two: (data) => { data.m.l[0].x = "new"; return data.got; } } };
