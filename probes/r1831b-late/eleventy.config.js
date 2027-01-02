const all = [];
export default (c) => { c.addGlobalData("eleventyComputed", { seen: () => (data) => { all.push(data.page.url); return all; } }); };
