export default (c) => { c.addCollection('o', (a) => { const l = a.getFilteredByGlob('posts/*.md'); return { part: l.slice(1) }; }); };
