export const data = { permalink: "/c/index.html" };
export default ({ collections }) => collections.copies.map((c) => `${c.url} ${JSON.stringify([c.data.total, c.data.obj, c.data.cond, c.data.tpl])} ${"total" in c.data} ${c.seen}`).join("\n");
