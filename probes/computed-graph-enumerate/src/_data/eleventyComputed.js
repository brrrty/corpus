module.exports = {
  graph: async (data) => JSON.stringify(data.collections.note.map(v => ({
    url: v.url,
    keys: Object.keys(v.data).sort(),
    entriesLen: Object.entries(v.data).length,
    hasGraph: "graph" in v.data,
    graph: typeof v.data.graph === "undefined" ? "undef" : String(v.data.graph).slice(0, 80),
    spreadKeys: Object.keys({...v.data}).sort(),
    forin: (() => { const k = []; for (const x in v.data) k.push(x); return k.sort(); })(),
  }))),
};
