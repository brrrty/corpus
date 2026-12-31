module.exports = { eleventyComputed: { got: (data) => { const o = data.m.in; delete o.url; o.z = 1; o[2] = "b"; o[1] = "a"; o.u = undefined; return 1; } } };
