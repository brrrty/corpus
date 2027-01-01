module.exports = class {
  data() { return { permalink: "/en/js/" }; }
  render(data) {
    const h = data.collections.hidden[0];
    return JSON.stringify([this.locale_links(h.url), this.locale_links("/es/hidden/"), this.locale_page(h.page, "es"), this.locale_links(["false"]), this.locale_url(false, "fr")]);
  }
}
