module.exports = (c) => { c.addFilter("rev", (l) => l.sort((a, b) => b.data.n - a.data.n)); };
