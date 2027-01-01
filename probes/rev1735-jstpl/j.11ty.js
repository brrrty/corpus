export const data = { permalink: "/j.html" };
export function render(d) { const r = d.collections.reads; return [r.length, r.total, r.want.length, r.map((x) => x.name).join(), Object.keys(r).join(), d.collections.pages.featured.map((p) => p.url).join()].join("|"); }
