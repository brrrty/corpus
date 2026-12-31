module.exports = { eleventyComputed: { got: (d) => { d.m.copy = d.refs; return 1; }, mid: "{{ got }}", two: (d) => { d.refs[0].author.url = "new"; return d.mid; } } };
