# drmullerman.com

Website of Dr. Maryna Mullerman, DVM.

**Easiest way:** ask Claude in the project, for example "add this article to Press" or "change the clinic phone number".

**By hand:** almost all the text is in `content.js`. Change the words between the quotes, save, and commit. The live site follows in a few minutes.
- To add a job, honor or article, copy a whole `{ ... },` line, paste it at the top of its list, and change the words.
- If a text contains a double quote ("), write it as \"
- If the page goes blank after an edit, a quote or comma is missing in `content.js`. Put back the previous version.

**Photos:** replace `maryna-persik.jpg` (square) or `tbilisi-clinic.jpg` (wide, 10:7) with a new picture that has the same file name.

**Colors:** the list at the top of `style.css`.

**In `index.html`:** the page title, the Tbilisi story, the quote and the footer.

**After changing `style.css`, `site.js` or `content.js`:** raise the number in `?v=4` in `index.html`, so browsers load the new files at once. Without that, returning visitors may see the old version for about 10 minutes.

**Ukrainian and Russian pages:** `uk/index.html` and `ru/index.html`. Their text is in those files, not in `content.js`, so change the clinic, address, phone or certifications there too. They also use `style.css`, so raise its `?v=` number in all three pages.

**For search engines:** the title and description at the top of each page, the `application/ld+json` block (job, clinic, languages, education; the same facts in all three pages) and `sitemap.xml`. When Dr. Mullerman changes clinics, update the block in all three pages.
