module.exports = { eleventyComputed: { out: (data) => (data.collections.post ?? []).map((p) => (p.data.back ?? []).length).join('') } };
