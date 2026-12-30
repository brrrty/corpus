const made = { data: { settings: { iso: { slug: "iso-100" } }, title: "T" } };
module.exports = { permalink: (data) => `/x/${data.origin.data.title}/${data.page.fileSlug}/`, origin: (data) => data.page.inputPath.includes("/p/") ? made : null };
