const fs = require('node:fs');
const path = require('node:path');
module.exports = (c) => {
  const { execFileSync } = require('node:child_process');
  c.on('eleventy.before', () => { fs.mkdirSync('gen',{recursive:true}); execFileSync(process.execPath, ['-e', 'require("fs").writeFileSync("gen/a.css","a{color:red}")']); });
  c.addGlobalData('hash', () => require('node:crypto').createHash('sha1').update(fs.readFileSync('gen/a.css')).digest('hex').slice(0, 8));
  c.addPassthroughCopy('gen');
  return { dir: { input: 'src' } };
};
