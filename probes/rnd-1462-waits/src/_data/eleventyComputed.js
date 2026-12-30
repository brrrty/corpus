// The middle page waits, and by then the others are done: the one before it and the one after.
module.exports = {
  graph: async (data) => {
    const notes = data.collections.note || [];
    for (let i = 0; i < (data.title === 'b' ? 2 : 1); i++) await null;
    return data.title + JSON.stringify(notes.map((v) => String(v.data.graph).length));
  },
};
