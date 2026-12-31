let kept;
module.exports = { eleventyComputed: { got: (d) => { kept = d.refs[0].author; kept.url = "new"; return 1; }, mid: "{{ got }}-{{ refs[0].author.url }}", two: (d) => { kept.url = "newer"; return d.mid; } } };
