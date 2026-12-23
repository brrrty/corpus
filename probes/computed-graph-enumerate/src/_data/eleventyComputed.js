module.exports = {
  graph: async (data) => JSON.stringify(data.collections.note.map(v => ({
    url: v.url,
    gtype: typeof v.data.graph,
    gjson: JSON.stringify(v.data.graph) ?? "undef",
    gctor: v.data.graph && v.data.graph.constructor && v.data.graph.constructor.name,
    ctype: typeof v.data.collections,
    ckeys: v.data.collections && Object.keys(v.data.collections),
    gdesc: JSON.stringify(Object.getOwnPropertyDescriptor(v.data, "graph") && Object.keys(Object.getOwnPropertyDescriptor(v.data, "graph"))),
    truthy: !!v.data.graph,
  }))),
};
