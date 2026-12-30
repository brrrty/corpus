const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T", l: [{ a: 1 }] } };
module.exports = { origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
