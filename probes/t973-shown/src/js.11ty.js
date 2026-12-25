module.exports = (data) => data.collections.listed.map((p) => p.url).sort().join();
