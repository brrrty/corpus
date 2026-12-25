class Library {
  constructor() { this.code = true; this.amended = 0; }
  set() { return this; }
  disable(rule) { if (rule === "code") this.code = false; return this; }
  render(text) {
    const tag = this.code && /^ {4}/.test(text) ? "pre" : "p";
    return `<${tag}>${text.trim()} ${this.amended}</${tag}>\n`;
  }
}
const library = new Library();
module.exports = (c) => {
  c.setLibrary("md", library);
  // 11ty 1.x has no amendLibrary.
  if (c.amendLibrary) c.amendLibrary("md", (md) => { md.amended++; });
  c.addFilter("markdown", (text) => library.render(text));
};
