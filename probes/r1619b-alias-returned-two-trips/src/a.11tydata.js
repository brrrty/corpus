module.exports = { eleventyComputed: { two: (d) => d.refs, mid: "{{ two | length }}", got: (d) => { d.refs[0].author.url = d.mid; return 1; } } };
