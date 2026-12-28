module.exports = { when: new Date(0), zero: 0, big: 5, flag: true, o2: { a: 1 }, eleventyComputed: {
  when: (d) => new Date(d.when), zero: () => -0, big: (d) => String(d.big), flag: () => true, off: () => false,
  tags: (d) => d.tags, und: () => undefined, arrs: "{{ arrs }}", fresh: (d) => d.arrs,
} };
