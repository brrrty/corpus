// a: a function. b: only a string. c: nothing computed. d: a function over a value it had.
const seen = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { eleventyComputed: { graph: seen } };
