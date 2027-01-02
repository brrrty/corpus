module.exports = c => {
  c.addTemplate('v.njk', '---js\nimport fs from "node:fs";\nconst z = typeof fs.readFileSync;\n---\n{{ z }}', {});
  c.addTemplate('w.njk', '---js\nconst z = require("node:path").sep;\n---\n{{ z }}', {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js'], dir: { input: 'src' } };
};
