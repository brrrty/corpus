module.exports = (c) => {
  c.addPairedShortcode('fn', function (s) { (this.page.notes ||= []).push(s); return '['+this.page.notes.length+']'; }); c.addShortcode('notes', function () { return (this.page.notes || []).join(); });
  return { dir: { input: 'src' } };
};
