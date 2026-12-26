/* Project filters. Without JavaScript every project just stays visible. */
const bar = document.querySelector('.flt'), tiles = document.querySelectorAll('.tiles li');
bar.hidden = false;
bar.addEventListener('click', e => {
  const f = e.target.dataset.f;
  if (f === undefined) return;
  bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.target));
  tiles.forEach(t => { t.hidden = f && !t.dataset.g.includes(f); });
});
