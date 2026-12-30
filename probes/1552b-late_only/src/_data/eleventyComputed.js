const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { origin: (data) => data.page.fileSlug === "one" ? made : null, late: (data) => ((data.collections || {}).post, made) };
