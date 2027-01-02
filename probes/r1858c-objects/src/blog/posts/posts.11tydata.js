export default {
  tags: "posts", cats: ["b"], solo: ["s"], merged: { b: 2 },
  eleventyComputed: { who: (d) => d.people.ann, writer: (d) => d.author, catsToo: (d) => d.cats },
};
