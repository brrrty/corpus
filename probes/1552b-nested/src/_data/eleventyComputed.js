const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { wrap: { origin: (data) => data.page.inputPath.includes("/p/") ? made : null } };
