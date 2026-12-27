/* Puts the text from content.js on the page and runs the motion. No need to edit this for normal updates. */

/* Turns the text in content.js into HTML, one piece per element id. build.js uses the same function to write that HTML
   into the pages, so search engines and AI tools can read it without running scripts. */
function renderSite(S) {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const url = s => /^https:\/\//.test(s) ? esc(s) : '#';
  const each = (list, draw) => (list || []).map(draw).join('');
  const C = S.contact, hello = (S.words || { hello: 'Hello Dr. Mullerman,' }).hello;
  const arrow = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b23c12" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  const item = h => `<li class="rise"><b>${esc(h.name)}</b>${h.text ? `<span>${esc(h.text)}</span>` : ''}</li>`;
  const mailto = i => 'mailto:' + C.email + '?subject=' + encodeURIComponent(i.subject) + '&body=' + encodeURIComponent([hello, '', ...i.questions.flatMap(q => [q, ''])].join('\r\n'));
  return {
    'intro': each(S.intro, t => `<p>${esc(t)}</p>`),
    'about-text': each(S.about, t => `<p class="rise">${esc(t)}</p>`),
    'facts': each(S.facts, f => `<div class="rise"><dt>${esc(f.label)}</dt><dd>${f.lines.map(esc).join('<br>')}</dd></div>`),
    'certs': each(S.certifications, c => `<li class="rise"><img src="${esc(c.logo)}" alt="" loading="lazy"><div><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><span class="when">${esc(c.by)}</span></div></li>`),
    'interest-list': each(S.interests, i => `<li><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></li>`),
    'jobs': '<i></i>' + each(S.experience, j => `<li class="rise"><h3>${esc(j.role)}</h3><p>${esc(j.text)}</p>${j.when ? `<p class="when">${esc(j.when)}</p>` : ''}</li>`),
    'honors': each(S.honors, item),
    'outreach': each(S.outreach, item),
    'press-list': each(S.press, p => `<li class="rise"><a href="${url(p.link)}"><span><b>${esc(p.title)}</b>${esc(p.source)}</span>${arrow}</a></li>`),
    'qa': each(S.questions, q => `<li class="rise"><h3>${esc(q.question)}</h3><p>${esc(q.answer)}</p></li>`),
    'asks': each(S.invitations, i => `<li class="rise"><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p><a class="btn" href="${esc(mailto(i))}">${esc(i.button)}</a></li>`),
    'clinic': `${esc(C.clinic)}<br>${esc(C.address)}<br><a href="tel:+1${C.phone.replace(/\D/g, '')}">${esc(C.phone)}</a>`
  };
}

if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const S = SITE, C = S.contact;
  const W = S.words || { copy: 'Copy Email Address', copied: 'Copied', selected: 'Selected, press copy' };
  for (const [id, html] of Object.entries(renderSite(S))) if ($(id)) $(id).innerHTML = html;
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(C.email); $('copy').textContent = W.copied; }
    catch { getSelection().selectAllChildren($('mail')); $('copy').textContent = W.selected; }
    setTimeout(() => { $('copy').textContent = W.copy; }, 2500);
  });
  $('mail').textContent = C.email; $('mail').href = 'mailto:' + C.email;
  $('linkedin').href = C.linkedin;
  document.querySelectorAll('.book').forEach(a => { a.href = C.booking; });

  /* Interest cards arrive one after another; the hover effect takes over once they have landed. */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    if (e.target.id === 'interest-list') {
      if (!still) [...e.target.children].forEach((li, n) => li.animate([{ opacity: 0, transform: 'translateY(36px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: n * 80, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' }));
    } else e.target.classList.add('in');
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rise,#interest-list').forEach(e => seen.observe(e));
  const wipe = document.querySelector('.wipe');
  const wiper = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { wipe.classList.add('in'); wiper.disconnect(); } }, { threshold: .15 });
  wiper.observe(wipe.parentElement);

  /* Progress bar, current menu item and the timeline follow the scroll position. */
  const links = [...document.querySelectorAll('nav a[href^="#"]')].slice(1);
  const parts = links.map(a => document.querySelector(a.getAttribute('href')));
  let queued = false;
  const follow = () => {
    queued = false;
    const h = innerHeight, max = document.documentElement.scrollHeight - h;
    $('bar').style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    document.querySelector('nav').classList.toggle('stuck', scrollY > 8);
    let now = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < h * .4) now = i; });
    if (scrollY >= max - 4 && max > 0) now = parts.length - 1;
    links.forEach((a, i) => { a.classList.toggle('on', i === now); i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    const r = $('jobs').getBoundingClientRect();
    if (!still) $('jobs').style.setProperty('--p', Math.max(0, Math.min(1, (h * .7 - r.top) / r.height)));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(follow); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); follow();
}
