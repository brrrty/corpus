const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { iso: (data) => data.origin && data.origin.data.settings.iso, origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
