module.exports = c => {
  c.addTemplate('_includes/l.njk','---js\n{ z: "SAME" }\n---\n<v>{{ content | safe }}{{ z }}</v>',{});
  c.addTemplate('_includes/crlf.njk','---js\r\n{ z: "CRLF" }\r\n---\r\n<c>{{ content | safe }}{{ z }}</c>',{});
  return {templateFormats:['md','njk'],dir:{input:'src'}};
};
