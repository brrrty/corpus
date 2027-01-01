// The middle page waits, and by then the others are done: the one before it and the one after.
module.exports = {
  graph: async (data) => {
    const notes = data.collections.note || [];
    if (data.title === "b") for (let i = 0; i < 20; i++) await null;
    return data.title + JSON.stringify(notes.map((v) => String(v.data.graph).length));
  },
};
