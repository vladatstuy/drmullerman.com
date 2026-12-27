/* Writes the text from the three content.js files into the three pages, so search engines and AI tools can read it
   without running scripts. Run "node build.js" after every change to a content.js file or site.js.
   "node build.js --check" changes nothing and fails if a page is out of date. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const check = process.argv.includes('--check');
let stale = 0;
for (const dir of ['', 'uk/', 'ru/']) {
  const parts = vm.runInNewContext(read(dir + 'content.js') + '\n' + read('site.js') + '\nrenderSite(SITE)');
  const page = dir + 'index.html', before = read(page);
  let html = before;
  for (const [id, inner] of Object.entries(parts)) {
    const open = `<!--${id}-->`, close = `<!--/${id}-->`, from = html.indexOf(open), to = html.indexOf(close);
    if (from < 0 || to < from) throw new Error(`${page}: markers for "${id}" are missing`);
    html = html.slice(0, from + open.length) + inner + html.slice(to);
  }
  if (html === before) continue;
  stale++;
  if (!check) fs.writeFileSync(path.join(__dirname, page), html);
  console.log(page + (check ? ' is out of date' : ' updated'));
}
if (!stale) console.log('All pages are up to date');
if (check && stale) process.exitCode = 1;
