const look = (data) => data.title + JSON.stringify((data.collections.note || []).map((v) => String(v.data.graph).length));
const made = new WeakMap();
async function make(data) {
  if (data.kind === "timer") await new Promise((r) => setTimeout(r, 5));
  for (let i = 0; i < data.before; i++) await null;
  for (const v of data.collections.note || []) await v.template.read();
  const seen = look(data);
  for (let i = 0; i < data.after; i++) await null;
  return seen;
}
module.exports = {
  graph: (data) => {
    const notes = data.collections.note || [];
    if (data.kind === "sync") return look(data);
    if (data.kind === "then") return Promise.resolve().then(() => look(data));
    if (data.kind === "thenable") return { then: (f) => f(look(data)) };
    if (!made.has(notes)) made.set(notes, make(data)); return made.get(notes);
  },
  count: (data) => (data.collections.note || []).length,
};
