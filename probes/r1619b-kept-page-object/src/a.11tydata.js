let kept;
module.exports = { eleventyComputed: { got: (d) => { kept = d.refs[0].author; kept.url = "new"; return 1; }, two: (d) => { kept.url = "newer"; return d.got; } } };
