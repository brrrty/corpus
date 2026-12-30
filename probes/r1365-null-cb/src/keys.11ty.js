module.exports = (d) => d.collections.post.map((p) => Object.keys(p.data||{}).filter(k=>!/^(eleventy|pkg|collections|page)/.test(k)).sort().join()).join("|");
