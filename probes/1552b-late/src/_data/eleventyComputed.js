const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { late: (data) => ((data.collections || {}).post, made), origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
