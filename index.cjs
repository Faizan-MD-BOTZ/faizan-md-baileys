// faizan-md-baileys-official 7.2.4-faizan.1 — CJS bundle loader.
// The bundle ships in parts (GitHub push size limits); this loader
// joins the raw bytes and compiles them as one module.
const fs = require('fs');
const path = require('path');
const Module = require('module');
const code = Buffer.concat(
  ['index.part1.js', 'index.part2.js', 'index.part3.js', 'index.part4.js'].map((f) =>
    fs.readFileSync(path.join(__dirname, f))
  )
).toString('utf8');
const m = new Module(module.id, module.parent);
m.filename = __filename;
m.paths = module.paths;
m._compile(code, __filename);
module.exports = m.exports;
