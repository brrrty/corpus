export const data = { layout: "base.webc", eleventyExcludeFromCollections: true, pagination: { data: "collections", size: 1, alias: "tag", filter: ["all"] }, permalink: (d) => `/tags/${d.tag.replace(" ", "-")}/` };
export const render = (d) => `<h1>${d.tag}</h1>` + d.collections[d.tag].map((p) => p.data.title).join();
