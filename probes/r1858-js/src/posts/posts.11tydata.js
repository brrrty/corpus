export default { eleventyComputed: { who: (d) => d.people.ann, letter: (d) => (d.title || "").slice(0, 1) } };
