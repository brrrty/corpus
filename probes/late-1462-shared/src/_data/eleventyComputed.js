// One promise for all pages, that reads every page's source first.
const made = new WeakMap();
async function make(notes) {
  const texts = [];
  for (const v of notes) texts.push((await v.template.read()).content.trim().length);
  return JSON.stringify(notes.map((v, i) => [v.url, texts[i], Object.fromEntries(Object.entries(v.data).filter(([k]) => ["title", "graph", "count"].includes(k)))]));
}
module.exports = {
  graph: async (data) => {
    const notes = data.collections.note;
    if (!notes) return make([]);
    if (!made.has(notes)) made.set(notes, make(notes));
    return await made.get(notes);
  },
  count: (data) => (data.collections.note || []).length,
};
