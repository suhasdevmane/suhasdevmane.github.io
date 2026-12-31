// Two pages whose names differ only in the case of a letter (sh:Rule and sh:rule) are one file
// on Windows and macOS, and the second one written replaced the first. The term that begins with a
// small letter, a property, gets a name of its own, and every link to it follows.
//   node apart.js <folder> <base URL>
const fs = require("fs"), path = require("path");
const [root, base] = process.argv.slice(2);
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = files(root), same = new Map();
for (const f of all) same.set(f.toLowerCase(), [...(same.get(f.toLowerCase()) || []), f]);
const moved = new Map();
const href = (f) => base + path.relative(root, f).split(path.sep).join("/");
for (const group of [...same.values()].filter((g) => g.length > 1)) {
  const small = group.filter((f) => /^[a-z]/.test(path.basename(f)));
  if (small.length !== group.length - 1) throw new Error("cannot tell apart: " + group.join(", "));
  for (const f of small) moved.set(f, f.replace(/\.html$/, "-property.html"));
}
for (const [from, to] of moved) {
  if (all.includes(to)) throw new Error("already there: " + to);
  fs.renameSync(from, to);
}
const renamed = [...moved].map(([from, to]) => [`"${href(from)}`, `"${href(to)}`]);
for (const f of files(root).filter((f) => /\.(html|json)$/.test(f))) {
  const text = fs.readFileSync(f, "utf-8");
  let now = text;
  for (const [from, to] of renamed) now = now.split(from).join(to);
  if (now !== text) fs.writeFileSync(f, now);
}
console.log(`pages told apart by a new name: ${moved.size}`);
