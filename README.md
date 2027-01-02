# drmullerman.com

Website of Dr. Maryna Mullerman, DVM.

**Easiest way:** ask Claude in the project, for example "add this article to Press" or "change the clinic phone number".

**By hand:** most of the text is in `content.js`. Change the words between the quotes, save, and commit. The live site follows in a few minutes.
- To add a job, honor or article, copy a whole `{ ... },` line, paste it at the top of its list, and change the words.
- If a text contains a double quote ("), write it as \"
- If the page goes blank after an edit, a quote or comma is missing in `content.js`. Put back the previous version.

**Reviews:** the `reviews` list in `content.js`. Use the reviewer's own words, keep the extract short, mark cuts with "…", and link to the full Google review. Add each one to all three `content.js` files.

**Photos:** replace `maryna-persik.jpg` (square), `maryna-meadow.jpg` (slightly taller than wide) or `tbilisi-clinic.jpg` (wide, 10:7) with a new picture that has the same file name.

**Colors:** the list at the top of `style.css`.

**Paw prints:** the drawing is `paws.svg`; their color and strength are the `--paw` values near the top of `style.css`. After changing the drawing, also raise the number after `paws.svg?v=` in `style.css`.

**In `index.html`:** the page title, the intro under her name, the About bio, the Tbilisi story, the quote and the footer.

**After changing `style.css`, `site.js` or `content.js`:** raise the number in `?v=11` in all three `index.html` files, so browsers load the new files at once. Without that, returning visitors may see the old version for about 10 minutes.

**Ukrainian and Russian pages:** they have the same sections as the English page. Their changing text is in `uk/content.js` and `ru/content.js`, in the same order as the main `content.js`. When you add a job, honor, review or article, or change the clinic, make the same change in all three. Headings, the intro, the About bio, the Tbilisi story, the quote and the footer are in `uk/index.html` and `ru/index.html`.

**For search engines:** the title and description at the top of each page, the `application/ld+json` block (job, clinic, languages, education; the same facts in all three pages) and `sitemap.xml`. When Dr. Mullerman changes clinics, update the block in all three pages.
