/** Builds the page from channels.js, then runs the TV and the keyboard. */
const pad = (n) => String(n).padStart(2, '0');

/** An element with attributes and children. Text is never read as HTML. */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (value !== undefined) node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

for (const [index, group] of channelGroups.entries()) {
  const list = el('ul', { class: 'grid' });
  for (const channel of group.channels) {
    const { number, title, kind, blurb, post, cover } = channel;
    const name = el('span', { class: 'name' }, title);
    if (channel.isNew) name.append(' ', el('span', { class: 'badge' }, 'New'));
    list.append(
      el(
        'li',
        {},
        el(
          'a',
          {
            class: 'channel',
            href: channel.href,
            'data-number': number,
            'data-title': title,
            'data-kind': kind,
            'data-blurb': blurb,
            'data-cover': cover,
            'data-post': post,
          },
          el(
            'span',
            { class: 'cover' },
            el('img', {
              src: cover,
              alt: channel.coverAlt,
              width: 1200,
              height: 630,
              loading: index ? 'lazy' : 'eager',
            }),
          ),
          el(
            'span',
            { class: 'caption' },
            el('span', { class: 'number', 'aria-hidden': 'true' }, pad(number)),
            el('span', {}, name, el('span', { class: 'kind' }, kind)),
          ),
        ),
      ),
    );
  }
  document
    .getElementById('channels')
    .append(
      el('section', { 'aria-labelledby': `group-${group.id}` }, el('h2', { id: `group-${group.id}` }, group.name), list),
    );
}

const tiles = [...document.querySelectorAll('.channel')];
const byId = (id) => document.getElementById(id);
const tv = byId('tv-link');
const cover = byId('tv-cover');
const play = byId('tv-play');
const post = byId('tv-post');
const surprise = byId('surprise');
let picked = null;

/** Put a channel on the TV and mark its cover. */
function pick(tile) {
  if (tile === picked) return;
  picked?.classList.remove('picked');
  tile.classList.add('picked');
  picked = tile;

  const { number = '', title = '', kind = '', blurb = '', post: postHref } = tile.dataset;
  tv.href = play.href = tile.href;
  cover.src = tile.dataset.cover;
  byId('tv-number').textContent = `CH ${number.padStart(2, '0')}`;
  byId('tv-title').textContent = title;
  byId('tv-kind').textContent = kind;
  byId('tv-blurb').textContent = blurb;
  post.hidden = !postHref;
  if (postHref) post.href = postHref;

  // Restart the tuning flicker.
  tv.classList.remove('tuning');
  void tv.offsetWidth;
  tv.classList.add('tuning');
}

/** Pick a channel and move the keyboard to it. */
function go(tile) {
  pick(tile);
  tile.focus({ preventScroll: true });
  tile.scrollIntoView({ block: 'center', behavior: 'instant' });
}

// The short wait lets the mouse cross other covers on its way to the TV.
let hover = 0;
for (const tile of tiles) {
  tile.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hover);
    hover = window.setTimeout(() => pick(tile), 110);
  });
  tile.addEventListener('pointerleave', () => clearTimeout(hover));
  tile.addEventListener('focus', () => pick(tile));
}
// Small screens have no TV, so nothing starts out marked there.
if (matchMedia('(min-width: 1024px)').matches) pick(tiles[0]);

/** The nearest cover in a direction, by where things are on the page. */
function neighbor(from, dx, dy) {
  const a = from.getBoundingClientRect();
  let best = null;
  let bestCost = Infinity;
  for (const tile of tiles) {
    const b = tile.getBoundingClientRect();
    const x = b.left - a.left;
    const y = b.top - a.top;
    const along = x * dx + y * dy;
    const across = Math.abs(x * dy) + Math.abs(y * dx);
    if (along < 10 || (dx && across > 10)) continue;
    const cost = along + across * 0.5;
    if (cost < bestCost) [best, bestCost] = [tile, cost];
  }
  return best;
}

const arrows = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
let typed = '';
let typing = 0;

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  // Arrows only steer once a cover has focus, so they still scroll the page.
  const tile = event.target.closest('.channel');
  if (tile && arrows[event.key]) {
    const next = neighbor(tile, ...arrows[event.key]);
    if (next) {
      event.preventDefault();
      go(next);
    }
    return;
  }

  if (/^\d$/.test(event.key)) {
    typed = (typed + event.key).slice(-2);
    clearTimeout(typing);
    typing = window.setTimeout(() => (typed = ''), 1200);
    const match = tiles.find((t) => Number(t.dataset.number) === Number(typed));
    if (match) go(match);
  }
});

surprise.hidden = false;
surprise.addEventListener('click', () => {
  const others = tiles.filter((tile) => tile !== picked);
  go(others[Math.floor(Math.random() * others.length)]);
});

// Put the first channel on, for small screens too, where nothing is marked.
if (!picked) {
  pick(tiles[0]);
  picked.classList.remove('picked');
  picked = null;
}
