const first = (o, key) => { if (o && Array.isArray(o[key])) o[key] = o[key][0]; };
module.exports = {
  eleventyComputed: {
    reply: (data) => {
      const found = { ...data.refs?.[0] };
      first(found, "url");
      first(found.author, "url");
      return { name: found.author?.name, url: found.author?.url };
    },
  },
};
