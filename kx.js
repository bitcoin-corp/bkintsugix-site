// bkintsugix.com: mobile menu, and the open Kintsugi jobs from bwalletx.com's public feed.
// The feed is another site's data: every field is checked, and only ids that match the
// Kintsugi offer pattern become links (to the bChatX board). Rendered with textContent only.
(() => {
  const b = document.querySelector('.menu-btn'), l = document.getElementById('links');
  b.onclick = () => b.setAttribute('aria-expanded', l.classList.toggle('open'));
  l.addEventListener('click', (e) => { if (e.target.closest('a')) { l.classList.remove('open'); b.setAttribute('aria-expanded', false); } });

  const FEED = 'https://bwalletx.com/data/kintsugi-offers.json';
  const BOARD = 'https://www.bchatx.com/contracts/kintsugi?job=';
  const SHOW = 9;
  const list = document.querySelector('[data-jobs]'), empty = document.querySelector('[data-jobs-empty]'), count = document.querySelector('[data-count]');
  const money = (n) => (n < 1 ? `${Math.round(n * 100)}¢` : `$${n % 1 ? n.toFixed(2) : n}`);
  const time = (h) => (h < 1 ? `about ${Math.round(h * 60)} min` : `about ${+h.toFixed(1)} h`);

  fetch(FEED, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => {
    const open = (Array.isArray(d?.offers) ? d.offers : []).filter((o) =>
      o && o.status === 'open' && o.kind === 'tender' && typeof o.id === 'string' && /^KS-OFFER-\d{4}(-v\d{1,3})?$/.test(o.id)
      && typeof o.title === 'string' && o.title.trim() && Number.isFinite(o.dev_usd) && o.dev_usd >= 0 && o.dev_usd < 1e6);
    if (!open.length) { empty.hidden = false; return; }
    count.textContent = `${open.length} open`;
    for (const o of open.slice(0, SHOW)) {
      const li = document.createElement('li'), a = document.createElement('a'), t = document.createElement('b'), p = document.createElement('span'), m = document.createElement('span');
      li.className = 'job';
      a.href = BOARD + encodeURIComponent(o.id);
      t.textContent = o.title.trim().slice(0, 120);
      p.className = 'p'; p.textContent = money(o.dev_usd);
      m.textContent = [Number.isFinite(o.estimate_h) && o.estimate_h > 0 ? time(o.estimate_h) : '', 'Take it in bChatX →'].filter(Boolean).join(' · ');
      a.append(t, p, m); li.append(a); list.append(li);
    }
  }).catch(() => { empty.hidden = false; });
})();
