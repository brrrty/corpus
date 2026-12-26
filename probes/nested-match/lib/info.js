const memo = {};
// Alpha and Gamma are of one photo; Beta has its own.
module.exports = (slug) => (memo[slug] ??= { slug, data: { set: { lens: { name: slug === "p2" ? "wide" : "tele" } } } });
