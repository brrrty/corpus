module.exports = { data: { permalink: "a.txt" }, render(d) { return this.by_rank(d.collections.ranked).map((i) => i.data.title).join(","); } };
