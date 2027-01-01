// The search box and the category buttons on the home page. Without this script all games are simply listed.
{
  const tiles = [...document.querySelectorAll('#list li')], chips = [...document.querySelectorAll('.chip')];
  const box = document.getElementById('find'), none = document.getElementById('none'), count = document.getElementById('count');
  let kind = '';
  const show = () => {
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const t of tiles) {
      const ok = (!kind || t.dataset.kind.split(' ').includes(kind)) && words.every(w => t.dataset.words.includes(w));
      t.hidden = !ok; n += ok;
    }
    none.hidden = n > 0;
    count.textContent = n + (n === 1 ? ' game' : ' games');
  };
  for (const c of chips) c.addEventListener('click', () => {
    kind = c.dataset.kind;
    for (const o of chips) o.setAttribute('aria-pressed', o === c);
    show();
  });
  box.addEventListener('input', show);
  document.getElementById('tools').hidden = false;
  if (box.value) show();
}
