export default class {
  data() {
    return { permalink: "js.xml" };
  }
  async render(data) {
    const post = data.collections.post[0].data.page;
    const both = await Promise.all([
      this.renderTransforms('<a href="/y/">y</a>', post, "https://example.com/"),
      this.renderTransforms('<a href="/z/">z</a>', undefined, "https://example.com/"),
    ]);
    return both.join("\n");
  }
}
