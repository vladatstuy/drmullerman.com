# drmullerman.com

Website of Dr. Maryna Mullerman, DVM.

**Easiest way:** ask Claude in the project, for example "add this article to Press" or "change the clinic phone number".

**By hand:** almost all the text is in `content.js`. Change the words between the quotes, save, and commit. The live site follows in a few minutes.
- To add a job, honor or article, copy a whole `{ ... },` line, paste it at the top of its list, and change the words.
- If a text contains a double quote ("), write it as \"
- If the page goes blank after an edit, a quote or comma is missing in `content.js`. Put back the previous version.

**Then update the pages:** run `node build.js`, or ask Claude to. It copies the text from the three `content.js` files into the pages, so Google, ChatGPT and Claude can read it without running scripts. Visitors see a `content.js` change even without this step, but search tools may not. Do not edit the text between the `<!--name-->` markers in the pages by hand, because the next build replaces it.

**Photos:** replace `maryna-persik.jpg` (square) or `tbilisi-clinic.jpg` (wide, 10:7) with a new picture that has the same file name.

**Colors:** the list at the top of `style.css`.

**In `index.html`:** the page title, the Tbilisi story, the quote and the footer.

**After changing `style.css`, `site.js` or `content.js`:** raise the number in `?v=7` in all three `index.html` files, so browsers load the new files at once. Without that, returning visitors may see the old version for about 10 minutes.

**Ukrainian and Russian pages:** they have the same sections as the English page. Their changing text is in `uk/content.js` and `ru/content.js`, in the same order as the main `content.js`. When you add a job, honor, article or question, or change the clinic, make the same change in all three. Headings, the Tbilisi story, the quote and the footer are in `uk/index.html` and `ru/index.html`.

**For search engines:** the title and description at the top of each page, the `application/ld+json` block (job, clinic, languages, education; the same facts in all three pages) and `sitemap.xml`. When Dr. Mullerman changes clinics, update the block in all three pages.
