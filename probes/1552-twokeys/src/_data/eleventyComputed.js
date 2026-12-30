const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { again: (data) => data.page.inputPath.includes("/p/") ? made.data : null, origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
