module.exports = { eleventyComputed: { got: (data) => { data.m.l[0].x = "new"; return 1; }, two: (data) => { data.m.k = "new"; return data.got; } } };
