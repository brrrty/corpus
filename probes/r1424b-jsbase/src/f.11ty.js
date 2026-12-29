module.exports = class { data() { return { permalink: "/f.xml", eleventyExcludeFromCollections: true }; }
  async render({ collections }) { const p = collections.post[0]; const o = []; for (const b of [undefined, null, "", "/", "/x/", "https://e.com/"]) o.push(await this.renderTransforms(p.content, p.data.page, b)); o.push(await this.renderTransforms(p.content, p)); return o.join("\n"); } };
