module.exports = (d) => d.collections.post.map((p) => `[${p.data && p.data.dk}]`).join("");
