const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { related: (data) => ((data.collections || {}).post || []).filter((x) => x.url !== data.page.url), origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
