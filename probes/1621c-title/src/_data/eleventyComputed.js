module.exports = { origin: (data) => data.page.inputPath.includes("/p/") ? ({ data: { settings: { iso: { slug: "iso-100" } }, title: "T" } }) : null };
