const fixed = { name: "Fixed" };
const same = { name: "Same" };
export default {
  tags: "posts",
  author: same,
  eleventyComputed: {
    who: (d) => d.people.ann,
    lead: (d) => d.people.deep.team.lead,
    found: (d) => d.authors.find((a) => a.id === "ann"),
    team: (d) => d.authors[0].team,
    fixed: () => fixed,
    fresh: () => ({ name: "New" }),
    meta: { who: (d) => d.people.ann },
    bothObject: (d) => d.site.ann,
    bothList: (d) => d.site.list[0],
    list: (d) => d.people.list,
    own: (d) => d.author,
  },
};
