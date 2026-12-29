// Countdown to the album release
const release = new Date('2027-03-12T00:00:00');
const count = document.getElementById('count');

if (count) {
function tick() {
  const s = Math.max(0, Math.floor((release - Date.now()) / 1000));
  if (!s) {
    count.textContent = 'Out now!';
    return;
  }
  const parts = [
    [Math.floor(s / 86400), 'days'],
    [Math.floor(s / 3600) % 24, 'hours'],
    [Math.floor(s / 60) % 60, 'mins'],
    [s % 60, 'secs']
  ];
  count.innerHTML = parts.map(([n, label]) => `<span><b>${n}</b>${label}</span>`).join('');
}
tick();
setInterval(tick, 1000);
}

// Spinning disc
const disc = document.getElementById('disc');
disc?.addEventListener('click', () => {
  disc.setAttribute('aria-pressed', disc.classList.toggle('spin'));
});

// Shopping bag: name -> { price, qty }
let saved = [];
try { saved = JSON.parse(localStorage.getItem('lola-bag')) || []; } catch {}
const bag = new Map(saved);
const list = document.getElementById('bag-list');
const total = document.getElementById('bag-total');
const badge = document.getElementById('bag-count');

function drawBag() {
  let items = 0;
  let cost = 0;
  try { localStorage.setItem('lola-bag', JSON.stringify([...bag])); } catch {}
  list?.replaceChildren();

  bag.forEach(({ price, qty }, name) => {
    items += qty;
    cost += price * qty;

    const li = document.createElement('li');
    li.textContent = `${qty} × ${name}, £${price * qty}`;

    const remove = document.createElement('button');
    remove.textContent = 'Remove one';
    remove.setAttribute('aria-label', `Remove one ${name}`);
    remove.addEventListener('click', () => {
      if (qty > 1) bag.set(name, { price, qty: qty - 1 });
      else bag.delete(name);
      drawBag();
    });

    li.append(remove);
    list?.append(li);
  });

  badge.textContent = items;
  if (total) total.textContent = items
    ? `Total: £${cost}`
    : 'Your bag is empty. Add something from the merch above.';
}

document.querySelectorAll('[data-price]').forEach(button => {
  button.addEventListener('click', () => {
    const { name, price } = button.dataset;
    const qty = (bag.get(name)?.qty || 0) + 1;
    bag.set(name, { price: Number(price), qty });
    drawBag();
  });
});

drawBag();
